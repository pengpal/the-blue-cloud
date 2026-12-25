// The last part of a file address, without the query string
const fileName = (url) =>
    decodeURIComponent(url.split('?')[0]).split('/').pop()

export default fileName
