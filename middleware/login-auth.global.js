export default defineNuxtRouteMiddleware(async (to, from) => {
    const { $liff } = useNuxtApp()
    if (process.client) {
        await $liff.init({ liffId: '<填入LIFF ID>' })
        if ($liff.isLoggedIn()) {
            const profile = useState('userProfile', () => '')
            profile.value = await $liff.getDecodedIDToken()
        }
    }
})