/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                neutral: colors.neutral
            }
        }
    },
    daisyui: {
        themes: [
            {
                lofi: {
                    ...require('daisyui/src/theming/themes')['lofi'],
                    primary: '#2563EB',
                    'primary-content': '#FFFFFF',
                    secondary: '#0EA5A4',
                    info: '#2563EB',
                    'info-content': '#FFFFFF'
                }
            }
        ]
    },
    plugins: [require('daisyui')]
};
