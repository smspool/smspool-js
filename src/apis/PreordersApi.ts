/* tslint:disable */
/* eslint-disable */
/**
 * SMSPool API
 * Every endpoint accepts its parameters as form fields (POST) or query parameters (GET). A JSON object body (`Content-Type: application/json`) works too: its top-level fields are read as parameters; a parameter that is also in the query string or form body wins.  Authenticate with your API key from https://www.smspool.net/my/settings as a bearer token: `Authorization: Bearer <key>`. A `key` field in a POST body works too. Keep the key out of the URL: a URL is saved in browser history and can be recorded by proxies and logs on the way to us.  Use of the API is subject to the [Terms of Service](https://www.smspool.net/tos#api). Article 11 covers API use: sanctions and geographic restrictions, what you must require of your own users if you resell the service, and the safekeeping of keys.  ## Errors  An error answers with `success: 0`, a human-readable `message` and, where the API can name the cause, a machine-readable `type`. Check `type`, not the text of `message`. Parameter and key errors also carry `errors`, one entry per problem (`message`, `param`, `type`); the top-level `message` and `type` repeat the API key\'s entry when there is one, otherwise the first.  | `type` | HTTP | Meaning | | --- | --- | --- | | `MISSING_PARAMETER` | 400 | A required parameter was not sent | | `INVALID_PARAMETER` | varies | A parameter has a value the endpoint cannot use | | `INVALID_POOL` | 400 | `/purchase/sms`: the `pool` name does not exist | | `INVALID_KEY` | 401 / 403 | The API key is malformed (401) or unknown or revoked (403) | | `API_KEY_SCOPE` | 403 | The API key is not allowed to call this endpoint, or not from this IP address | | `RATE_LIMITED` | 429 | Too many requests; wait for the `Retry-After` header\'s seconds | | `IDEMPOTENCY_IN_PROGRESS` | 409 | The first request with this `Idempotency-Key` has not finished |  Endpoints add their own types (for example `OUT_OF_STOCK`). Older errors may have no `type`.  ## Idempotent purchases  `/purchase/sms`, `/purchase/rental`, `/esim/purchase` and `/voucher/generate` accept an optional `Idempotency-Key` header (or an `idempotency_key` parameter): 1 to 128 printable ASCII characters that you choose, unique per purchase, for example a UUID. If a request times out, send it again with the same key:  - the first request runs normally; - a repeat within 24 hours answers with the first request\'s status and body and the header `Idempotent-Replay: true`, and buys nothing; - a repeat while the first is still running answers `409` with `type: IDEMPOTENCY_IN_PROGRESS`; retry shortly.  A request that bought nothing (`success: 0`) does not use up its key, so it can be retried with the same one. A key belongs to your account and the endpoint. Requests without a key behave as they always have.  ## MCP server for AI assistants  `https://api.smspool.net/mcp` is a [Model Context Protocol](https://modelcontextprotocol.io) server: connect an AI assistant or agent to it (Claude, Cursor, VS Code and other MCP clients) and it can look up services and prices, order numbers, read the SMS codes and manage rentals for you.  Add it as a remote server (transport: Streamable HTTP) and send your API key as the header `Authorization: Bearer <key>`. In Claude Code, for example:  ``` claude mcp add --transport http smspool https://api.smspool.net/mcp --header \"Authorization: Bearer <key>\" ```  Or in a client that reads a JSON configuration:  ```json {\"mcpServers\": {\"smspool\": {\"type\": \"http\", \"url\": \"https://api.smspool.net/mcp\", \"headers\": {\"Authorization\": \"Bearer <key>\"}}}} ```  Give the assistant its own key rather than your main one: create one under [API keys](https://www.smspool.net/my/api_key) with the scope **Orders** (it can buy, cancel and refund) or **Read only** (it can look but not spend), and revoke it there when you are done. Without a key the catalog and price tools still work.  | Tools | What they do | Key | | --- | --- | --- | | `list_countries`, `search_services`, `list_pools`, `get_price`, `suggest_countries`, `check_stock`, `list_rentals`, `get_rental_pricing` | Catalog, prices and stock | none | | `get_balance`, `list_active_orders`, `get_order_history`, `check_order`, `list_my_rentals`, `get_rental_status`, `get_rental_messages` | Your balance, orders, SMS codes and rentals | Read only | | `order_sms`, `cancel_order`, `resend_sms`, `order_rental`, `extend_rental`, `refund_rental` | Buy, cancel and refund; these spend or return balance | Orders |  Each tool runs the API endpoint of the same purpose, so prices, rate limits, key scopes and IP allowlists are the same as for the API itself. The tools that change something are marked as such, so a client can ask you before it runs them. Deposits, account settings and API keys cannot be reached through the MCP server.  ## Webhooks  Instead of polling `/sms/check`, set a webhook URL under Settings → Developer and receive each SMS as a signed JSON `POST`. The events are listed under Webhooks below; setup, retries and signature checks are described in [How to set up webhooks](https://www.smspool.net/article/how-to-setup-webhooks-for-smspool-ec19b80ade92).  ## Health check  `GET /up` needs no key and answers `200 {\"status\":\"ok\",...}` or `503 {\"status\":\"degraded\",...}`.
 *
 * The version of the OpenAPI document: 1.0
 * 
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 */

import * as runtime from '../runtime';

export interface PreorderCancelRequest {
    /**
     * 
     */
    orderid: string;
}

export interface PreorderCheckRequest {
    /**
     * 
     */
    orderid: string;
}

export interface PreorderCreateRequest {
    /**
     * Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     */
    service: string;
    /**
     * Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     */
    country: string;
    /**
     * 
     */
    pool: string;
    /**
     * 
     */
    maxPrice: number;
    /**
     * 
     */
    areacode?: string;
}

export interface PreorderPriceRequest {
    /**
     * Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     */
    service: string;
    /**
     * Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     */
    country: string;
    /**
     * 
     */
    pool: string;
}

/**
 * PreordersApi - interface
 * 
 * @export
 * @interface PreordersApiInterface
 */
export interface PreordersApiInterface {
    /**
     * Creates request options for preorderCancel without sending the request
     * @param {string} orderid 
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderCancelRequestOpts(requestParameters: PreorderCancelRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Cancel
     * @param {string} orderid 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderCancelRaw(requestParameters: PreorderCancelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Cancel
     */
    preorderCancel(requestParameters: PreorderCancelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for preorderCheck without sending the request
     * @param {string} orderid 
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderCheckRequestOpts(requestParameters: PreorderCheckRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Check
     * @param {string} orderid 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderCheckRaw(requestParameters: PreorderCheckRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Check
     */
    preorderCheck(requestParameters: PreorderCheckRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for preorderCreate without sending the request
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {string} country Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     * @param {string} pool 
     * @param {number} maxPrice 
     * @param {string} [areacode] 
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderCreateRequestOpts(requestParameters: PreorderCreateRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Create
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {string} country Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     * @param {string} pool 
     * @param {number} maxPrice 
     * @param {string} [areacode] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderCreateRaw(requestParameters: PreorderCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Create
     */
    preorderCreate(requestParameters: PreorderCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for preorderPrice without sending the request
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {string} country Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     * @param {string} pool 
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderPriceRequestOpts(requestParameters: PreorderPriceRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Price
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {string} country Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     * @param {string} pool 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderPriceRaw(requestParameters: PreorderPriceRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Price
     */
    preorderPrice(requestParameters: PreorderPriceRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for preorderRetrieve without sending the request
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderRetrieveRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint allows you to retrieve preorders from the SMS Pool system. It is an HTTP POST request sent to the URL `https://api.smspool.net/preorder/retrieve`.  ### Request Parameters  This endpoint requires the \\`key\\` parameter which is your API key.
     * @summary Retrieve
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof PreordersApiInterface
     */
    preorderRetrieveRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint allows you to retrieve preorders from the SMS Pool system. It is an HTTP POST request sent to the URL `https://api.smspool.net/preorder/retrieve`.  ### Request Parameters  This endpoint requires the \\`key\\` parameter which is your API key.
     * Retrieve
     */
    preorderRetrieve(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

}

/**
 * 
 */
export class PreordersApi extends runtime.BaseAPI implements PreordersApiInterface {

    /**
     * Creates request options for preorderCancel without sending the request
     */
    async preorderCancelRequestOpts(requestParameters: PreorderCancelRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling preorderCancel().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const consumes: runtime.Consume[] = [
            { contentType: 'application/x-www-form-urlencoded' },
        ];
        // @ts-ignore: canConsumeForm may be unused
        const canConsumeForm = runtime.canConsumeForm(consumes);

        let formParams: { append(param: string, value: any): any };
        let useForm = false;
        if (useForm) {
            formParams = new FormData();
        } else {
            formParams = new URLSearchParams();
        }

        if (requestParameters['orderid'] != null) {
            formParams.append('orderid', requestParameters['orderid'] as any);
        }


        let urlPath = `/preorder/cancel`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Cancel
     */
    async preorderCancelRaw(requestParameters: PreorderCancelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.preorderCancelRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Cancel
     */
    async preorderCancel(requestParameters: PreorderCancelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.preorderCancelRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for preorderCheck without sending the request
     */
    async preorderCheckRequestOpts(requestParameters: PreorderCheckRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling preorderCheck().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const consumes: runtime.Consume[] = [
            { contentType: 'application/x-www-form-urlencoded' },
        ];
        // @ts-ignore: canConsumeForm may be unused
        const canConsumeForm = runtime.canConsumeForm(consumes);

        let formParams: { append(param: string, value: any): any };
        let useForm = false;
        if (useForm) {
            formParams = new FormData();
        } else {
            formParams = new URLSearchParams();
        }

        if (requestParameters['orderid'] != null) {
            formParams.append('orderid', requestParameters['orderid'] as any);
        }


        let urlPath = `/preorder/check`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Check
     */
    async preorderCheckRaw(requestParameters: PreorderCheckRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.preorderCheckRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Check
     */
    async preorderCheck(requestParameters: PreorderCheckRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.preorderCheckRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for preorderCreate without sending the request
     */
    async preorderCreateRequestOpts(requestParameters: PreorderCreateRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling preorderCreate().'
            );
        }

        if (requestParameters['country'] == null) {
            throw new runtime.RequiredError(
                'country',
                'Required parameter "country" was null or undefined when calling preorderCreate().'
            );
        }

        if (requestParameters['pool'] == null) {
            throw new runtime.RequiredError(
                'pool',
                'Required parameter "pool" was null or undefined when calling preorderCreate().'
            );
        }

        if (requestParameters['maxPrice'] == null) {
            throw new runtime.RequiredError(
                'maxPrice',
                'Required parameter "maxPrice" was null or undefined when calling preorderCreate().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const consumes: runtime.Consume[] = [
            { contentType: 'application/x-www-form-urlencoded' },
        ];
        // @ts-ignore: canConsumeForm may be unused
        const canConsumeForm = runtime.canConsumeForm(consumes);

        let formParams: { append(param: string, value: any): any };
        let useForm = false;
        if (useForm) {
            formParams = new FormData();
        } else {
            formParams = new URLSearchParams();
        }

        if (requestParameters['service'] != null) {
            formParams.append('service', requestParameters['service'] as any);
        }

        if (requestParameters['country'] != null) {
            formParams.append('country', requestParameters['country'] as any);
        }

        if (requestParameters['pool'] != null) {
            formParams.append('pool', requestParameters['pool'] as any);
        }

        if (requestParameters['areacode'] != null) {
            formParams.append('areacode', requestParameters['areacode'] as any);
        }

        if (requestParameters['maxPrice'] != null) {
            formParams.append('max_price', requestParameters['maxPrice'] as any);
        }


        let urlPath = `/preorder/create`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Create
     */
    async preorderCreateRaw(requestParameters: PreorderCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.preorderCreateRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Create
     */
    async preorderCreate(requestParameters: PreorderCreateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.preorderCreateRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for preorderPrice without sending the request
     */
    async preorderPriceRequestOpts(requestParameters: PreorderPriceRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling preorderPrice().'
            );
        }

        if (requestParameters['country'] == null) {
            throw new runtime.RequiredError(
                'country',
                'Required parameter "country" was null or undefined when calling preorderPrice().'
            );
        }

        if (requestParameters['pool'] == null) {
            throw new runtime.RequiredError(
                'pool',
                'Required parameter "pool" was null or undefined when calling preorderPrice().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }
        const consumes: runtime.Consume[] = [
            { contentType: 'application/x-www-form-urlencoded' },
        ];
        // @ts-ignore: canConsumeForm may be unused
        const canConsumeForm = runtime.canConsumeForm(consumes);

        let formParams: { append(param: string, value: any): any };
        let useForm = false;
        if (useForm) {
            formParams = new FormData();
        } else {
            formParams = new URLSearchParams();
        }

        if (requestParameters['service'] != null) {
            formParams.append('service', requestParameters['service'] as any);
        }

        if (requestParameters['country'] != null) {
            formParams.append('country', requestParameters['country'] as any);
        }

        if (requestParameters['pool'] != null) {
            formParams.append('pool', requestParameters['pool'] as any);
        }


        let urlPath = `/preorder/price`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Price
     */
    async preorderPriceRaw(requestParameters: PreorderPriceRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.preorderPriceRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Price
     */
    async preorderPrice(requestParameters: PreorderPriceRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.preorderPriceRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for preorderRetrieve without sending the request
     */
    async preorderRetrieveRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/preorder/retrieve`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * This API endpoint allows you to retrieve preorders from the SMS Pool system. It is an HTTP POST request sent to the URL `https://api.smspool.net/preorder/retrieve`.  ### Request Parameters  This endpoint requires the \\`key\\` parameter which is your API key.
     * Retrieve
     */
    async preorderRetrieveRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.preorderRetrieveRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint allows you to retrieve preorders from the SMS Pool system. It is an HTTP POST request sent to the URL `https://api.smspool.net/preorder/retrieve`.  ### Request Parameters  This endpoint requires the \\`key\\` parameter which is your API key.
     * Retrieve
     */
    async preorderRetrieve(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.preorderRetrieveRaw(initOverrides);
        return await response.value();
    }

}
