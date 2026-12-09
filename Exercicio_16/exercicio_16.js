
let code = Number(prompt("Enter an HTTP status code: "))

switch (code) {
    case 200:
        console.log("200 - OK: Request successful.")
        break

    case 201:
        console.log("201 - Created: Resource successfully created.")
        break

    case 301:
        console.log("301 - Moved Permanently: Resource has been permanently moved.")
        break

    case 400:
        console.log("400 - Bad Request: Invalid request.")
        break

    case 401:
        console.log("401 - Unauthorized: Authentication required.")
        break

    case 403:
        console.log("403 - Forbidden: Access denied.")
        break

    case 404:
        console.log("404 - Not Found: Resource not found.")
        break

    case 500:
        console.log("500 - Internal Server Error: Server encountered an error.")
        break

    default:
        if (code >= 200 && code <= 299) {
            console.log("2xx - Success.")
        } else if (code >= 400 && code <= 499) {
            console.log("4xx - Client Error.")
        } else if (code >= 500 && code <= 599) {
            console.log("5xx - Server Error.")
        } else {
            console.log("Unknown HTTP status code.")
        }
}
