module.exports = {content:['./*.html','./*.js'], ...{
            theme: {
                extend: {
                    colors: {
                        dark: '#0a0a0a',
                        cardBg: '#121212',
                        cardHover: '#1a1a1a',
                        borderDark: '#262626',
                        accentWhite: '#ffffff',
                        subtleGray: '#a1a1aa'
                    },
                    fontFamily: {
                        sans: ['Inter', 'Noto Sans KR', 'sans-serif'],
                        mono: ['Fira Code', 'monospace']
                    },
                    keyframes: {
                        pulseGlow: {
                            '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
                            '50%': { opacity: '0.8', transform: 'scale(1.05)' }
                        },
                        float: {
                            '0%, 100%': { transform: 'translateY(0px)' },
                            '50%': { transform: 'translateY(-8px)' }
                        },
                        scanline: {
                            '0%': { transform: 'translateY(-100%)' },
                            '100%': { transform: 'translateY(1000%)' }
                        }
                    },
                    animation: {
                        'pulse-glow': 'pulseGlow 6s ease-in-out infinite',
                        'float': 'float 4s ease-in-out infinite',
                        'scanline': 'scanline 8s linear infinite'
                    }
                }
            }
        }
    }