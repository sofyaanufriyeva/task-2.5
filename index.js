const profile = {
    name: 'Andrey',
    age: 27,
    preferences: {
        theme: 'light',
        language: 'ru',
        notifications: true
    }
}

function updateTheme(profile, theme) {
    const { preferences } = profile

    return {
        ...profile,
        preferences: {
            ...preferences,
            theme: theme
        }
    }
}

const updatedProfile = updateTheme(profile, 'dark')

console.log('Исходная тема: ', profile.preferences.theme)           // light
console.log('Новая тема: ', updatedProfile.preferences.theme)       // dark
console.log('Профили разные: ', profile !== updatedProfile)         // true
console.log('Preferences разные: ', profile.preferences !== updatedProfile.preferences) // true