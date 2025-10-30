const config = {
  content: ['./src/**/*.{html,ts}'],
  safelist: ['text-link-muted'],
  theme: {
    extend: {
      colors: {
        'ui-primary': 'var(--primary-color)',
        'body-default': 'var(--text-color)',
        'link-muted': 'var(--link-text-color)',
        'surface-default': 'var(--background-color)',
        'surface-subtle': 'var(--background-secondary)',
        'chip-tag': 'var(--tags-bg-color)',
        'chip-user': 'var(--user-attached-color)',
        'ui-light': 'var(--border-color-light)',
        'ui-dark': 'var(--border-color-dark)',
      },
      fontFamily: {
        'app-base': ['var(--font-family-base)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
