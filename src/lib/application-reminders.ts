export type ApplicationReminderRecord = {
    id: string | number;
    status?: string | null;
    applied_at?: string | null;
    Opportunities?: { Title?: string | null } | Array<{ Title?: string | null }> | null;
};

export type DueApplicationReminder = {
    id: string;
    title: string;
    appliedAt: string;
};

const REMINDER_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000;

const reminderKey = (userId: string, applicationId: string) =>
    `oppvia:application-reminder:${userId}:${applicationId}`;

export function getDueApplicationReminders(
    applications: ApplicationReminderRecord[],
    userId: string,
    now = Date.now()
): DueApplicationReminder[] {
    return applications.flatMap((application) => {
        if (String(application.status ?? '').toLowerCase() !== 'applied' || !application.applied_at) {
            return [];
        }

        const appliedTime = new Date(application.applied_at).getTime();
        if (!Number.isFinite(appliedTime) || now - appliedTime < REMINDER_INTERVAL_MS) {
            return [];
        }

        try {
            const snoozedUntil = Number(localStorage.getItem(reminderKey(userId, String(application.id))) ?? 0);
            if (snoozedUntil > now) return [];
        } catch {
            // If browser storage is unavailable, keep the reminder visible.
        }

        const related = Array.isArray(application.Opportunities)
            ? application.Opportunities[0]
            : application.Opportunities;

        return [{
            id: String(application.id),
            title: related?.Title || 'Your application',
            appliedAt: application.applied_at
        }];
    });
}

export function snoozeApplicationReminder(
    userId: string,
    applicationId: string,
    now = Date.now()
): boolean {
    try {
        localStorage.setItem(
            reminderKey(userId, applicationId),
            String(now + REMINDER_INTERVAL_MS)
        );
        return true;
    } catch {
        return false;
    }
}
