// Задание 1 через фетч
const HACKER_BASE_URL = 'https://hacker-news.firebaseio.com/v0';

class FetchClient {
    constructor() {
        this._baseUrl = HACKER_BASE_URL;
    }

    async getStories(endpoint) {
        const response = await fetch(`${this._baseUrl}${endpoint}`);

        if (!response.ok) {
            throw new Error(`Ошибка Fetch: ${response.status}`);
        }

        return response.json();
    }
}
const client = new FetchClient();
(async () => {
    console.log('Задание 1 через Fetch:', await client.getStories('/topstories.json'));
})();

// Задание 1, через XHR
const XMLHttpRequest = typeof window !== 'undefined'
    ? window.XMLHttpRequest
    : require('xmlhttprequest').XMLHttpRequest;
class XhrClient {
    constructor() {
        this._baseUrl = HACKER_BASE_URL;
    }

    _request(method, endpoint, body = null) {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open(method, `${this._baseUrl}${endpoint}`);

            if (body) {
                xhr.setRequestHeader('Content-Type', 'application/json');
            }

            xhr.onload = () => {
                if (xhr.status >= 200 && xhr.status < 300) {
                    resolve(JSON.parse(xhr.responseText));
                } else {
                    reject(new Error(`Ошибка XHR: ${xhr.status}`));
                }
            };

            xhr.onerror = () => reject(new Error('Ошибка сети'));

            xhr.send(body ? JSON.stringify(body) : null);
        });
    }

    getStories(endpoint) {
        return this._request('GET', endpoint);
    }
}
const xhrClient = new XhrClient();
(async () => {
    console.log('Задание 1 через XHR:', await xhrClient.getStories('/topstories.json'));
})();

// Задание 2

class HackerNewsController {
    constructor(client) {
        this._client = client;
    }

    getItems(endpoint) {
        return this._client.getStories(endpoint);
    }
}

(async () => {
    const fetchController = new HackerNewsController(new FetchClient());
    console.log('Задание 2 через Fetch:', await fetchController.getItems('/topstories.json'));

    const xhrController = new HackerNewsController(new XhrClient());
    console.log('Задание 2 через XHR:', await xhrController.getItems('/topstories.json'));
})();