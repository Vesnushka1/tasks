// Задание 1 через фетч
class FetchClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async get(endpoint) {
        const response = await fetch(`${this.baseUrl}${endpoint}`);

        if (!response.ok) {
            throw new Error(`Ошибка Fetch: ${response.status}`);
        }

        return response.json();
    }

    async post(endpoint, data) {
        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Ошибка Fetch: ${response.status}`);
        }

        return response.json();
    }
}
const client = new FetchClient('https://hacker-news.firebaseio.com');
(async () => {
    console.log('Задание 1 через Fetch:', await client.get('/v0/topstories.json'));
})();

// Задание 1, через XHR
const XMLHttpRequest = typeof window !== 'undefined'
    ? window.XMLHttpRequest
    : require('xmlhttprequest').XMLHttpRequest;
class XhrClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    _request(method, endpoint, body = null) {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest();
            xhr.open(method, `${this.baseUrl}${endpoint}`);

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

    get(endpoint) {
        return this._request('GET', endpoint);
    }

    post(endpoint, body) {
        return this._request('POST', endpoint, body);
    }
}
const xhrClient = new XhrClient('https://hacker-news.firebaseio.com');
(async () => {
    console.log('Задание 1 через XHR:', await xhrClient.get('/v0/topstories.json'));
})();

// Задание 2

class ApiController {
    constructor(client) {
        this._client = client;
    }

    get(endpoint) {
        return this._client.get(endpoint);
    }

    post(endpoint, body) {
        return this._client.post(endpoint, body);
    }
}

const BASE_URL = 'https://hacker-news.firebaseio.com';
(async () => {
    const fetchController = new ApiController(new FetchClient(BASE_URL));
    console.log('Задание 2 через Fetch:', await fetchController.get('/v0/topstories.json'));

    const xhrController = new ApiController(new XhrClient(BASE_URL));
    console.log('Задание 2 через XHR:', await xhrController.get('/v0/topstories.json'));
})();