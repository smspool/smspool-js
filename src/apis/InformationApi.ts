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

export interface CountryRetrieveAllRequest {
    /**
     * 
     */
    showAll?: string;
}

export interface PoolRetrieveValidRequest {
    /**
     * Service retrieved from \'\'Service list\" endpoint
     */
    service: string;
    /**
     * Country retrieved from \'\'Country list\" endpoint
     */
    country: string;
    /**
     * Return array format
     */
    web?: string;
    /**
     * 
     */
    includeStock?: string;
}

export interface RequestAutoCountryRequest {
    /**
     * Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     */
    service: string;
    /**
     * Set to 1 to prefer the cheapest country among those close to the best score; 0 (default) picks purely on the score.
     */
    pricingOption?: number;
}

export interface RequestSuccessRateRequest {
    /**
     * Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     */
    service: string;
    /**
     * Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     */
    country?: string;
}

export interface RequestSuggestedCountriesRequest {
    /**
     * Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     */
    service: string;
}

export interface ServiceRetrieveAllRequest {
    /**
     * 
     */
    country?: string;
}

/**
 * InformationApi - interface
 * 
 * @export
 * @interface InformationApiInterface
 */
export interface InformationApiInterface {
    /**
     * Creates request options for countryRetrieveAll without sending the request
     * @param {string} [showAll] 
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    countryRetrieveAllRequestOpts(requestParameters: CountryRetrieveAllRequest): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint is used to retrieve the full country list for SMSPool requests. It sends an HTTP GET request to the URL `https://api.smspool.net/country/retrieve_all`.
     * @summary Country list
     * @param {string} [showAll] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    countryRetrieveAllRaw(requestParameters: CountryRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint is used to retrieve the full country list for SMSPool requests. It sends an HTTP GET request to the URL `https://api.smspool.net/country/retrieve_all`.
     * Country list
     */
    countryRetrieveAll(requestParameters: CountryRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for poolRetrieveAll without sending the request
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    poolRetrieveAllRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint is used to retrieve a list of our active pools for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/pool/retrieve_all`.
     * @summary Pool list
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    poolRetrieveAllRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint is used to retrieve a list of our active pools for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/pool/retrieve_all`.
     * Pool list
     */
    poolRetrieveAll(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for poolRetrieveValid without sending the request
     * @param {string} service Service retrieved from \\\&#39;\\\&#39;Service list\\\&quot; endpoint
     * @param {string} country Country retrieved from \\\&#39;\\\&#39;Country list\\\&quot; endpoint
     * @param {string} [web] Return array format
     * @param {string} [includeStock] 
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    poolRetrieveValidRequestOpts(requestParameters: PoolRetrieveValidRequest): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint is used to retrieve suggested pools for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/pool/retrieve_valid`.  Please use either the service ID, or the service name as service param.
     * @summary Suggested Pools
     * @param {string} service Service retrieved from \\\&#39;\\\&#39;Service list\\\&quot; endpoint
     * @param {string} country Country retrieved from \\\&#39;\\\&#39;Country list\\\&quot; endpoint
     * @param {string} [web] Return array format
     * @param {string} [includeStock] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    poolRetrieveValidRaw(requestParameters: PoolRetrieveValidRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint is used to retrieve suggested pools for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/pool/retrieve_valid`.  Please use either the service ID, or the service name as service param.
     * Suggested Pools
     */
    poolRetrieveValid(requestParameters: PoolRetrieveValidRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestAutoCountry without sending the request
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {number} [pricingOption] Set to 1 to prefer the cheapest country among those close to the best score; 0 (default) picks purely on the score.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    requestAutoCountryRequestOpts(requestParameters: RequestAutoCountryRequest): Promise<runtime.RequestOpts>;

    /**
     * Returns the country SMSPool would order from for this service when you do not want to choose one (the quick order\'s \"Pick for me\"). It sends an HTTP POST request to the URL `https://api.smspool.net/request/auto_country`.  Every country with stock is scored on its expected success rate, weighed down when little stock backs it, minus a little per dollar, plus a bonus when it matches the country your request\'s IP resolves to (a local number verifies more often). The IP country is only used for that comparison; it is neither stored nor returned. Ties go to more stock, then the lower price. With `pricing_option=1` the cheapest country within reach of the best score wins instead.  `success_rate` is that expected rate. Where the service has at least 20 recent orders in the country it is the measured rate and `rate_measured` is true. With fewer, it is an estimate that blends those orders (`rate_orders` of them) with how the country does across all services and how the service does elsewhere, and `rate_measured` is false.  Send `auto_country=1` to `/purchase/sms` to order with the same choice in one call.
     * @summary Pick the best country for a service
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {number} [pricingOption] Set to 1 to prefer the cheapest country among those close to the best score; 0 (default) picks purely on the score.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    requestAutoCountryRaw(requestParameters: RequestAutoCountryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Returns the country SMSPool would order from for this service when you do not want to choose one (the quick order\'s \"Pick for me\"). It sends an HTTP POST request to the URL `https://api.smspool.net/request/auto_country`.  Every country with stock is scored on its expected success rate, weighed down when little stock backs it, minus a little per dollar, plus a bonus when it matches the country your request\'s IP resolves to (a local number verifies more often). The IP country is only used for that comparison; it is neither stored nor returned. Ties go to more stock, then the lower price. With `pricing_option=1` the cheapest country within reach of the best score wins instead.  `success_rate` is that expected rate. Where the service has at least 20 recent orders in the country it is the measured rate and `rate_measured` is true. With fewer, it is an estimate that blends those orders (`rate_orders` of them) with how the country does across all services and how the service does elsewhere, and `rate_measured` is false.  Send `auto_country=1` to `/purchase/sms` to order with the same choice in one call.
     * Pick the best country for a service
     */
    requestAutoCountry(requestParameters: RequestAutoCountryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestBalance without sending the request
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    requestBalanceRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * Retrieves your account balance in USD.  ### Request Parameters  Only your API key, sent as a bearer token.  ### Response  A JSON object with a `balance` field: the balance as a string with two decimals, for example `\"5.00\"`.
     * @summary Balance
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    requestBalanceRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieves your account balance in USD.  ### Request Parameters  Only your API key, sent as a bearer token.  ### Response  A JSON object with a `balance` field: the balance as a string with two decimals, for example `\"5.00\"`.
     * Balance
     */
    requestBalance(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestSuccessRate without sending the request
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {string} [country] Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    requestSuccessRateRequestOpts(requestParameters: RequestSuccessRateRequest): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint is used to retrieve success per country for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/request/success_rate`.  Please use either the service ID, or the service name as service param.
     * @summary Retrieve country success rates per service
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {string} [country] Country name or country ID which can be retrieved at the /country/retrieve_all endpoint
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    requestSuccessRateRaw(requestParameters: RequestSuccessRateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint is used to retrieve success per country for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/request/success_rate`.  Please use either the service ID, or the service name as service param.
     * Retrieve country success rates per service
     */
    requestSuccessRate(requestParameters: RequestSuccessRateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestSuggestedCountries without sending the request
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    requestSuggestedCountriesRequestOpts(requestParameters: RequestSuggestedCountriesRequest): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint is used to retrieve suggested countries for SMS pool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/request/suggested_countries`.  Please use either the service ID, or the service name as service param.
     * @summary Suggested Countries
     * @param {string} service Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    requestSuggestedCountriesRaw(requestParameters: RequestSuggestedCountriesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint is used to retrieve suggested countries for SMS pool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/request/suggested_countries`.  Please use either the service ID, or the service name as service param.
     * Suggested Countries
     */
    requestSuggestedCountries(requestParameters: RequestSuggestedCountriesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for serviceRetrieveAll without sending the request
     * @param {string} [country] 
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    serviceRetrieveAllRequestOpts(requestParameters: ServiceRetrieveAllRequest): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint is used to retrieve the full service list for SMSPool requests. It sends an HTTP GET request to the URL `https://api.smspool.net/service/retrieve_all`.
     * @summary Service list
     * @param {string} [country] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof InformationApiInterface
     */
    serviceRetrieveAllRaw(requestParameters: ServiceRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint is used to retrieve the full service list for SMSPool requests. It sends an HTTP GET request to the URL `https://api.smspool.net/service/retrieve_all`.
     * Service list
     */
    serviceRetrieveAll(requestParameters: ServiceRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

}

/**
 * 
 */
export class InformationApi extends runtime.BaseAPI implements InformationApiInterface {

    /**
     * Creates request options for countryRetrieveAll without sending the request
     */
    async countryRetrieveAllRequestOpts(requestParameters: CountryRetrieveAllRequest): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        if (requestParameters['showAll'] != null) {
            queryParameters['show_all'] = requestParameters['showAll'];
        }

        const headerParameters: runtime.HTTPHeaders = {};


        let urlPath = `/country/retrieve_all`;

        return {
            path: urlPath,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * This API endpoint is used to retrieve the full country list for SMSPool requests. It sends an HTTP GET request to the URL `https://api.smspool.net/country/retrieve_all`.
     * Country list
     */
    async countryRetrieveAllRaw(requestParameters: CountryRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.countryRetrieveAllRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint is used to retrieve the full country list for SMSPool requests. It sends an HTTP GET request to the URL `https://api.smspool.net/country/retrieve_all`.
     * Country list
     */
    async countryRetrieveAll(requestParameters: CountryRetrieveAllRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.countryRetrieveAllRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for poolRetrieveAll without sending the request
     */
    async poolRetrieveAllRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};


        let urlPath = `/pool/retrieve_all`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * This API endpoint is used to retrieve a list of our active pools for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/pool/retrieve_all`.
     * Pool list
     */
    async poolRetrieveAllRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.poolRetrieveAllRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint is used to retrieve a list of our active pools for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/pool/retrieve_all`.
     * Pool list
     */
    async poolRetrieveAll(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.poolRetrieveAllRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for poolRetrieveValid without sending the request
     */
    async poolRetrieveValidRequestOpts(requestParameters: PoolRetrieveValidRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling poolRetrieveValid().'
            );
        }

        if (requestParameters['country'] == null) {
            throw new runtime.RequiredError(
                'country',
                'Required parameter "country" was null or undefined when calling poolRetrieveValid().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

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

        if (requestParameters['web'] != null) {
            formParams.append('web', requestParameters['web'] as any);
        }

        if (requestParameters['includeStock'] != null) {
            formParams.append('include_stock', requestParameters['includeStock'] as any);
        }


        let urlPath = `/pool/retrieve_valid`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * This API endpoint is used to retrieve suggested pools for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/pool/retrieve_valid`.  Please use either the service ID, or the service name as service param.
     * Suggested Pools
     */
    async poolRetrieveValidRaw(requestParameters: PoolRetrieveValidRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.poolRetrieveValidRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint is used to retrieve suggested pools for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/pool/retrieve_valid`.  Please use either the service ID, or the service name as service param.
     * Suggested Pools
     */
    async poolRetrieveValid(requestParameters: PoolRetrieveValidRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.poolRetrieveValidRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestAutoCountry without sending the request
     */
    async requestAutoCountryRequestOpts(requestParameters: RequestAutoCountryRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling requestAutoCountry().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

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

        if (requestParameters['pricingOption'] != null) {
            formParams.append('pricing_option', requestParameters['pricingOption'] as any);
        }


        let urlPath = `/request/auto_country`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Returns the country SMSPool would order from for this service when you do not want to choose one (the quick order\'s \"Pick for me\"). It sends an HTTP POST request to the URL `https://api.smspool.net/request/auto_country`.  Every country with stock is scored on its expected success rate, weighed down when little stock backs it, minus a little per dollar, plus a bonus when it matches the country your request\'s IP resolves to (a local number verifies more often). The IP country is only used for that comparison; it is neither stored nor returned. Ties go to more stock, then the lower price. With `pricing_option=1` the cheapest country within reach of the best score wins instead.  `success_rate` is that expected rate. Where the service has at least 20 recent orders in the country it is the measured rate and `rate_measured` is true. With fewer, it is an estimate that blends those orders (`rate_orders` of them) with how the country does across all services and how the service does elsewhere, and `rate_measured` is false.  Send `auto_country=1` to `/purchase/sms` to order with the same choice in one call.
     * Pick the best country for a service
     */
    async requestAutoCountryRaw(requestParameters: RequestAutoCountryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestAutoCountryRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Returns the country SMSPool would order from for this service when you do not want to choose one (the quick order\'s \"Pick for me\"). It sends an HTTP POST request to the URL `https://api.smspool.net/request/auto_country`.  Every country with stock is scored on its expected success rate, weighed down when little stock backs it, minus a little per dollar, plus a bonus when it matches the country your request\'s IP resolves to (a local number verifies more often). The IP country is only used for that comparison; it is neither stored nor returned. Ties go to more stock, then the lower price. With `pricing_option=1` the cheapest country within reach of the best score wins instead.  `success_rate` is that expected rate. Where the service has at least 20 recent orders in the country it is the measured rate and `rate_measured` is true. With fewer, it is an estimate that blends those orders (`rate_orders` of them) with how the country does across all services and how the service does elsewhere, and `rate_measured` is false.  Send `auto_country=1` to `/purchase/sms` to order with the same choice in one call.
     * Pick the best country for a service
     */
    async requestAutoCountry(requestParameters: RequestAutoCountryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestAutoCountryRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestBalance without sending the request
     */
    async requestBalanceRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/request/balance`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * Retrieves your account balance in USD.  ### Request Parameters  Only your API key, sent as a bearer token.  ### Response  A JSON object with a `balance` field: the balance as a string with two decimals, for example `\"5.00\"`.
     * Balance
     */
    async requestBalanceRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestBalanceRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieves your account balance in USD.  ### Request Parameters  Only your API key, sent as a bearer token.  ### Response  A JSON object with a `balance` field: the balance as a string with two decimals, for example `\"5.00\"`.
     * Balance
     */
    async requestBalance(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestBalanceRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestSuccessRate without sending the request
     */
    async requestSuccessRateRequestOpts(requestParameters: RequestSuccessRateRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling requestSuccessRate().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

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


        let urlPath = `/request/success_rate`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * This API endpoint is used to retrieve success per country for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/request/success_rate`.  Please use either the service ID, or the service name as service param.
     * Retrieve country success rates per service
     */
    async requestSuccessRateRaw(requestParameters: RequestSuccessRateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestSuccessRateRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint is used to retrieve success per country for SMSPool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/request/success_rate`.  Please use either the service ID, or the service name as service param.
     * Retrieve country success rates per service
     */
    async requestSuccessRate(requestParameters: RequestSuccessRateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestSuccessRateRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestSuggestedCountries without sending the request
     */
    async requestSuggestedCountriesRequestOpts(requestParameters: RequestSuggestedCountriesRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling requestSuggestedCountries().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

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


        let urlPath = `/request/suggested_countries`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * This API endpoint is used to retrieve suggested countries for SMS pool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/request/suggested_countries`.  Please use either the service ID, or the service name as service param.
     * Suggested Countries
     */
    async requestSuggestedCountriesRaw(requestParameters: RequestSuggestedCountriesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestSuggestedCountriesRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint is used to retrieve suggested countries for SMS pool requests. It sends an HTTP POST request to the URL `https://api.smspool.net/request/suggested_countries`.  Please use either the service ID, or the service name as service param.
     * Suggested Countries
     */
    async requestSuggestedCountries(requestParameters: RequestSuggestedCountriesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestSuggestedCountriesRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for serviceRetrieveAll without sending the request
     */
    async serviceRetrieveAllRequestOpts(requestParameters: ServiceRetrieveAllRequest): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        if (requestParameters['country'] != null) {
            queryParameters['country'] = requestParameters['country'];
        }

        const headerParameters: runtime.HTTPHeaders = {};


        let urlPath = `/service/retrieve_all`;

        return {
            path: urlPath,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * This API endpoint is used to retrieve the full service list for SMSPool requests. It sends an HTTP GET request to the URL `https://api.smspool.net/service/retrieve_all`.
     * Service list
     */
    async serviceRetrieveAllRaw(requestParameters: ServiceRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.serviceRetrieveAllRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint is used to retrieve the full service list for SMSPool requests. It sends an HTTP GET request to the URL `https://api.smspool.net/service/retrieve_all`.
     * Service list
     */
    async serviceRetrieveAll(requestParameters: ServiceRetrieveAllRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.serviceRetrieveAllRaw(requestParameters, initOverrides);
        return await response.value();
    }

}
