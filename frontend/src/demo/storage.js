// Demo mode: stands in for Firebase Storage. Nothing leaves the browser.
// Small images are kept so posts can show them. Other files keep only a name.
const LIMIT = 300 * 1024

export const initializeApp = () => ({})
export const getStorage = () => ({})
export const ref = (_storage, path) => ({ name: path.split('/').pop() })

export const uploadBytesResumable = (target, file) => ({
    snapshot: { ref: { ...target, file } },
    on: (_event, onProgress, _onError, onDone) => {
        onProgress({ bytesTransferred: 1, totalBytes: 1 })
        setTimeout(onDone, 400)
    },
})

export const getDownloadURL = ({ name, file }) => {
    const label = `#/${encodeURIComponent(name)}`
    if (!file?.type?.startsWith('image/') || file.size > LIMIT) {
        return Promise.resolve(
            `${import.meta.env.BASE_URL}demo-file.html${label}`
        )
    }
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result + label)
        reader.onerror = reject
        reader.readAsDataURL(file)
    })
}
