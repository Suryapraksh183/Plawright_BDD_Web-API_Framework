require("dotenv").config();
const { request } = require("playwright");

class ApiHelper {
  constructor() {
    this.baseURL = process.env.API_BASE_URL || process.env.BASE_URL;
    this.apiKey = process.env.API_KEY;
    this.context = null;
  }

  async init() {
    this.context = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: {
        "Content-Type": "application/json",
        ...(this.apiKey && { Authorization: `Bearer ${this.apiKey}` }),
      },
    });
    return this;
  }

  async get(endpoint, params = {}) {
    const response = await this.context.get(endpoint, { params });
    return this._handleResponse(response);
  }

  async post(endpoint, body = {}) {
    const response = await this.context.post(endpoint, { data: body });
    return this._handleResponse(response);
  }

  async put(endpoint, body = {}) {
    const response = await this.context.put(endpoint, { data: body });
    return this._handleResponse(response);
  }

  async patch(endpoint, body = {}) {
    const response = await this.context.patch(endpoint, { data: body });
    return this._handleResponse(response);
  }

  async delete(endpoint) {
    const response = await this.context.delete(endpoint);
    return this._handleResponse(response);
  }

  async _handleResponse(response) {
    const status = response.status();
    let body;
    try {
      body = await response.json();
    } catch {
      body = await response.text();
    }
    return { status, body, headers: response.headers() };
  }

  async dispose() {
    if (this.context) await this.context.dispose();
  }
}

module.exports = ApiHelper;
