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

export interface PurchaseSmsRequest {
    /**
     * The service or number retrieved from the `Service List` endpoint
     */
    service: string;
    /**
     * 
     */
    idempotencyKey?: string;
    /**
     * The country in ISO format or number retrieved from the `Country List` endpoint
     */
    country?: string;
    /**
     * The pool ID or name retrieved from the `Pool List` endpoint (optional). An unknown name answers 400 `INVALID_POOL`.
     */
    pool?: string;
    /**
     * The max price you are willing to pay per number
     */
    maxPrice?: number;
    /**
     * Set to 0 if you\'d like the cheapest numbers, set to 1 for highest success rate
     */
    pricingOption?: number;
    /**
     * Quantity of numbers ordered, 1 to 20. Must be a whole number.
     */
    quantity?: number;
    /**
     * Areacodes you would like to include or exclude in JSON format
     */
    areacode?: string;
    /**
     * Set exclude to 1 if you would like to exclude all listed area codes.
     */
    exclude?: number;
    /**
     * Optional param; set to 1 if you\'d like to create a token link that anyone can access.
     */
    createToken?: number;
    /**
     * Options: SMS, VOICE, FLASH. SMS will receive regular SMS, VOICE will receive phone calls that mentions the SMS and FLASH is for FLASH calls for verification.
     */
    activationType?: string;
    /**
     * Options: 1 or 2. Pick a carrier (only works for pool Foxtrot US)
     */
    carrier?: number;
    /**
     * In case you want to select a specific phone number to order. Digits with the country code; a leading +, spaces and dashes are ignored.
     */
    phonenumber?: number;
    /**
     * Set to 1 to let SMSPool pick the country: every country with stock is scored on its expected success rate (estimated from the country\'s record across all services when the service has few orders there; weighed down when little stock backs it, minus a little per dollar) with a bonus for a local number, the country your request\'s IP resolves to; with pricing_option=1 the cheapest country close to the best score wins. Ignored when country is sent. The response then carries auto_country with the chosen country and the reason.
     */
    autoCountry?: number;
    /**
     * Set to `v2` for one response shape whatever the quantity: `{success, orders, failed, message}`. Leave out for the legacy shapes.
     */
    response?: string;
    /**
     * 
     */
    software?: number;
}

export interface RequestAreacodesRequest {
    /**
     * The service or number retrieved from the `Service List` endpoint
     */
    service: string;
    /**
     * The country in ISO format or number retrieved from the `Country List` endpoint
     */
    country: string;
    /**
     * The pool or number retrieved from the `Pool List` endpoint (optional)
     */
    pool: string;
}

export interface RequestHistoryRequest {
    /**
     * Which row you\'d like to start from
     */
    start?: number;
    /**
     * Max length of all rows
     */
    length?: number;
    /**
     * Search query for phone number, order_code, service or country
     */
    search?: string;
}

export interface RequestHistorySearchRequest {
    /**
     * The search term, as typed into the order history\'s search box. At most 32 characters.
     */
    search: string;
    /**
     * `next` from the previous call. Leave out for the first call.
     */
    cursor?: string;
    /**
     * Matches per call, 1 to 500 (default 100).
     */
    limit?: number;
}

export interface SmsActivateRequest {
    /**
     * 
     */
    orderid: string;
}

export interface SmsAllStockRequest {
    /**
     * Country retrieved from \'\'Country list\" endpoint (optional)
     */
    country?: string;
    /**
     * Service retrieved from \'\'Service list\" endpoint (optional)
     */
    service?: string;
    /**
     * Pool retrieved from \'\'Pool list\" endpoint (optional)
     */
    pool?: string;
}

export interface SmsArchiveRequest {
    /**
     * The order code from the `Order SMS` endpoint.
     */
    orderid: string;
}

export interface SmsCancelRequest {
    /**
     * 
     */
    orderid?: string;
    /**
     * 
     */
    orderids?: string;
    /**
     * 
     */
    expiry?: number;
    /**
     * 
     */
    ban?: number;
}

export interface SmsCheckRequest {
    /**
     * 
     */
    orderid: string;
}

export interface SmsCheckResendRequest {
    /**
     * 
     */
    orderid: string;
}

export interface SmsMissedRequest {
    /**
     * Only return messages for this number, including the country code. Leave it out for all your numbers.
     */
    phonenumber?: number;
    /**
     * Maximum number of messages. Defaults to 100, at most 500.
     */
    limit?: number;
}

export interface SmsReactivateRequest {
    /**
     * 
     */
    orderid: string;
}

export interface SmsResendRequest {
    /**
     * 
     */
    orderid: string;
}

export interface SmsStockRequest {
    /**
     * Country retrieved from \'\'Country list\" endpoint
     */
    country: string;
    /**
     * Service retrieved from \'\'Service list\" endpoint
     */
    service: string;
    /**
     * Pool retrieved from \'\'Pool list\" endpoint
     */
    pool?: string;
    /**
     * 
     */
    includePrice?: number;
}

export interface SmsUnarchiveRequest {
    /**
     * The order ID retrieved from /purchase/sms
     */
    orderid: string;
}

/**
 * SMSApi - interface
 * 
 * @export
 * @interface SMSApiInterface
 */
export interface SMSApiInterface {
    /**
     * Creates request options for purchaseSms without sending the request
     * @param {string} service The service or number retrieved from the &#x60;Service List&#x60; endpoint
     * @param {string} [idempotencyKey] 
     * @param {string} [country] The country in ISO format or number retrieved from the &#x60;Country List&#x60; endpoint
     * @param {string} [pool] The pool ID or name retrieved from the &#x60;Pool List&#x60; endpoint (optional). An unknown name answers 400 &#x60;INVALID_POOL&#x60;.
     * @param {number} [maxPrice] The max price you are willing to pay per number
     * @param {number} [pricingOption] Set to 0 if you\\\&#39;d like the cheapest numbers, set to 1 for highest success rate
     * @param {number} [quantity] Quantity of numbers ordered, 1 to 20. Must be a whole number.
     * @param {string} [areacode] Areacodes you would like to include or exclude in JSON format
     * @param {number} [exclude] Set exclude to 1 if you would like to exclude all listed area codes.
     * @param {number} [createToken] Optional param; set to 1 if you\\\&#39;d like to create a token link that anyone can access.
     * @param {string} [activationType] Options: SMS, VOICE, FLASH. SMS will receive regular SMS, VOICE will receive phone calls that mentions the SMS and FLASH is for FLASH calls for verification.
     * @param {number} [carrier] Options: 1 or 2. Pick a carrier (only works for pool Foxtrot US)
     * @param {number} [phonenumber] In case you want to select a specific phone number to order. Digits with the country code; a leading +, spaces and dashes are ignored.
     * @param {number} [autoCountry] Set to 1 to let SMSPool pick the country: every country with stock is scored on its expected success rate (estimated from the country\\\&#39;s record across all services when the service has few orders there; weighed down when little stock backs it, minus a little per dollar) with a bonus for a local number, the country your request\\\&#39;s IP resolves to; with pricing_option&#x3D;1 the cheapest country close to the best score wins. Ignored when country is sent. The response then carries auto_country with the chosen country and the reason.
     * @param {string} [response] Set to &#x60;v2&#x60; for one response shape whatever the quantity: &#x60;{success, orders, failed, message}&#x60;. Leave out for the legacy shapes.
     * @param {number} [software] 
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    purchaseSmsRequestOpts(requestParameters: PurchaseSmsRequest): Promise<runtime.RequestOpts>;

    /**
     * Orders one or more numbers for a service.  ### Response shapes  Without `response=v2` the shape depends on `quantity`: one number returns the order object; several return a JSON array of order objects; if ordering stops part-way, an object with the orders bought so far under `\"0\"`, `\"1\"`, ... plus `message`.  With `response=v2` every case returns the same object:  - `success`: 1 when every requested number was ordered, otherwise 0 - `orders`: the orders that were placed (may be empty) - `failed`: the error that stopped the request, as a one-element list (empty on success) - `message`: a summary - `auto_country`: only with `auto_country=1`, the chosen country  `response=v2` is ignored together with `create_token=1`.  ### Pool  `pool` is a pool ID or name from the `Pool List` endpoint. A name that does not exist answers 400 with `type: INVALID_POOL`. Leave it out (or send it empty or `0`) for any pool.  ### Retrying safely  Send an `Idempotency-Key` header so a retry after a timeout cannot buy twice.
     * @summary Order SMS
     * @param {string} service The service or number retrieved from the &#x60;Service List&#x60; endpoint
     * @param {string} [idempotencyKey] 
     * @param {string} [country] The country in ISO format or number retrieved from the &#x60;Country List&#x60; endpoint
     * @param {string} [pool] The pool ID or name retrieved from the &#x60;Pool List&#x60; endpoint (optional). An unknown name answers 400 &#x60;INVALID_POOL&#x60;.
     * @param {number} [maxPrice] The max price you are willing to pay per number
     * @param {number} [pricingOption] Set to 0 if you\\\&#39;d like the cheapest numbers, set to 1 for highest success rate
     * @param {number} [quantity] Quantity of numbers ordered, 1 to 20. Must be a whole number.
     * @param {string} [areacode] Areacodes you would like to include or exclude in JSON format
     * @param {number} [exclude] Set exclude to 1 if you would like to exclude all listed area codes.
     * @param {number} [createToken] Optional param; set to 1 if you\\\&#39;d like to create a token link that anyone can access.
     * @param {string} [activationType] Options: SMS, VOICE, FLASH. SMS will receive regular SMS, VOICE will receive phone calls that mentions the SMS and FLASH is for FLASH calls for verification.
     * @param {number} [carrier] Options: 1 or 2. Pick a carrier (only works for pool Foxtrot US)
     * @param {number} [phonenumber] In case you want to select a specific phone number to order. Digits with the country code; a leading +, spaces and dashes are ignored.
     * @param {number} [autoCountry] Set to 1 to let SMSPool pick the country: every country with stock is scored on its expected success rate (estimated from the country\\\&#39;s record across all services when the service has few orders there; weighed down when little stock backs it, minus a little per dollar) with a bonus for a local number, the country your request\\\&#39;s IP resolves to; with pricing_option&#x3D;1 the cheapest country close to the best score wins. Ignored when country is sent. The response then carries auto_country with the chosen country and the reason.
     * @param {string} [response] Set to &#x60;v2&#x60; for one response shape whatever the quantity: &#x60;{success, orders, failed, message}&#x60;. Leave out for the legacy shapes.
     * @param {number} [software] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    purchaseSmsRaw(requestParameters: PurchaseSmsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Orders one or more numbers for a service.  ### Response shapes  Without `response=v2` the shape depends on `quantity`: one number returns the order object; several return a JSON array of order objects; if ordering stops part-way, an object with the orders bought so far under `\"0\"`, `\"1\"`, ... plus `message`.  With `response=v2` every case returns the same object:  - `success`: 1 when every requested number was ordered, otherwise 0 - `orders`: the orders that were placed (may be empty) - `failed`: the error that stopped the request, as a one-element list (empty on success) - `message`: a summary - `auto_country`: only with `auto_country=1`, the chosen country  `response=v2` is ignored together with `create_token=1`.  ### Pool  `pool` is a pool ID or name from the `Pool List` endpoint. A name that does not exist answers 400 with `type: INVALID_POOL`. Leave it out (or send it empty or `0`) for any pool.  ### Retrying safely  Send an `Idempotency-Key` header so a retry after a timeout cannot buy twice.
     * Order SMS
     */
    purchaseSms(requestParameters: PurchaseSmsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestActive without sending the request
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestActiveRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * The recommended endpoint to retrieve your current active orders, this will display all your orders at the same time. We recommend using this endpoint to iterate through your active orders to retrieve your SMS messages.
     * @summary Active orders
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestActiveRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * The recommended endpoint to retrieve your current active orders, this will display all your orders at the same time. We recommend using this endpoint to iterate through your active orders to retrieve your SMS messages.
     * Active orders
     */
    requestActive(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestArchive without sending the request
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestArchiveRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint is used to archive a request in the SMS Pool system. The HTTP POST request should be sent to `https://api.smspool.net/request/archive`.  ### Request Parameters  The \\`key\\` parameter is required for this endpoint, this is your API key.  ### Response  The response for this API endpoint will have a status code of 200, indicating a successful request. The response body will be in JSON format and will contain the following properties:  - `success` (integer): A flag indicating the success of the request. A value of 0 indicates failure. - `message` (string): An optional message providing additional information about the request. In this case, the message is empty.       Please note that the response may contain additional properties not mentioned here, but they can be ignored for the purpose of this documentation.
     * @summary Archive all orders
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestArchiveRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint is used to archive a request in the SMS Pool system. The HTTP POST request should be sent to `https://api.smspool.net/request/archive`.  ### Request Parameters  The \\`key\\` parameter is required for this endpoint, this is your API key.  ### Response  The response for this API endpoint will have a status code of 200, indicating a successful request. The response body will be in JSON format and will contain the following properties:  - `success` (integer): A flag indicating the success of the request. A value of 0 indicates failure. - `message` (string): An optional message providing additional information about the request. In this case, the message is empty.       Please note that the response may contain additional properties not mentioned here, but they can be ignored for the purpose of this documentation.
     * Archive all orders
     */
    requestArchive(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestAreacodes without sending the request
     * @param {string} service The service or number retrieved from the &#x60;Service List&#x60; endpoint
     * @param {string} country The country in ISO format or number retrieved from the &#x60;Country List&#x60; endpoint
     * @param {string} pool The pool or number retrieved from the &#x60;Pool List&#x60; endpoint (optional)
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestAreacodesRequestOpts(requestParameters: RequestAreacodesRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Request available areacodes
     * @param {string} service The service or number retrieved from the &#x60;Service List&#x60; endpoint
     * @param {string} country The country in ISO format or number retrieved from the &#x60;Country List&#x60; endpoint
     * @param {string} pool The pool or number retrieved from the &#x60;Pool List&#x60; endpoint (optional)
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestAreacodesRaw(requestParameters: RequestAreacodesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Request available areacodes
     */
    requestAreacodes(requestParameters: RequestAreacodesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestHistory without sending the request
     * @param {number} [start] Which row you\\\&#39;d like to start from
     * @param {number} [length] Max length of all rows
     * @param {string} [search] Search query for phone number, order_code, service or country
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestHistoryRequestOpts(requestParameters: RequestHistoryRequest): Promise<runtime.RequestOpts>;

    /**
     * This API endpoint is used to retrieve the history of SMS requests. It is an HTTP POST request that should be made to the following URL: `https://api.smspool.net/request/history`.  The request requires the \\`key\\` parameter which is your API key.  The response returned by the API is a JSON array. Each element in the array represents a historical SMS request and contains the following properties:  - `cost`: The cost of the SMS request. - `order_code`: The order code associated with the SMS request. - `phonenumber`: The phone number to which the SMS was sent. - `code`: The code associated with the SMS request. - `full_code`: The full code associated with the SMS request. - `short_name`: The short name associated with the SMS request. - `service`: The service associated with the SMS request. - `status`: The status of the SMS request. - `pool`: The pool associated with the SMS request. - `timestamp`: The timestamp of the SMS request. - `completed_on`: The completion date of the SMS request. - `expiry`: The expiry time of the SMS request. - `time_left`: The time left for the SMS request to expire.       Please note that the values for the properties are not provided in the response example, so they may be empty or null.  The last execution of this API request returned a response with a status code of 200, indicating a successful execution. The response body contained an array of SMS request history objects.  Please refer to the API documentation for more details on how to use this endpoint and interpret the response.
     * @summary Order History
     * @param {number} [start] Which row you\\\&#39;d like to start from
     * @param {number} [length] Max length of all rows
     * @param {string} [search] Search query for phone number, order_code, service or country
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestHistoryRaw(requestParameters: RequestHistoryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This API endpoint is used to retrieve the history of SMS requests. It is an HTTP POST request that should be made to the following URL: `https://api.smspool.net/request/history`.  The request requires the \\`key\\` parameter which is your API key.  The response returned by the API is a JSON array. Each element in the array represents a historical SMS request and contains the following properties:  - `cost`: The cost of the SMS request. - `order_code`: The order code associated with the SMS request. - `phonenumber`: The phone number to which the SMS was sent. - `code`: The code associated with the SMS request. - `full_code`: The full code associated with the SMS request. - `short_name`: The short name associated with the SMS request. - `service`: The service associated with the SMS request. - `status`: The status of the SMS request. - `pool`: The pool associated with the SMS request. - `timestamp`: The timestamp of the SMS request. - `completed_on`: The completion date of the SMS request. - `expiry`: The expiry time of the SMS request. - `time_left`: The time left for the SMS request to expire.       Please note that the values for the properties are not provided in the response example, so they may be empty or null.  The last execution of this API request returned a response with a status code of 200, indicating a successful execution. The response body contained an array of SMS request history objects.  Please refer to the API documentation for more details on how to use this endpoint and interpret the response.
     * Order History
     */
    requestHistory(requestParameters: RequestHistoryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestHistorySearch without sending the request
     * @param {string} search The search term, as typed into the order history\\\&#39;s search box. At most 32 characters.
     * @param {string} [cursor] &#x60;next&#x60; from the previous call. Leave out for the first call.
     * @param {number} [limit] Matches per call, 1 to 500 (default 100).
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestHistorySearchRequestOpts(requestParameters: RequestHistorySearchRequest): Promise<runtime.RequestOpts>;

    /**
     * One step of a search through your order history, newest orders first. Each call reads a bounded slice of your orders and returns the matches in it plus `next`. Pass `next` back as `cursor` to continue; the search is complete when `next` is `null`. A call can return no matches and still have a `next`.
     * @summary Search order history
     * @param {string} search The search term, as typed into the order history\\\&#39;s search box. At most 32 characters.
     * @param {string} [cursor] &#x60;next&#x60; from the previous call. Leave out for the first call.
     * @param {number} [limit] Matches per call, 1 to 500 (default 100).
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    requestHistorySearchRaw(requestParameters: RequestHistorySearchRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * One step of a search through your order history, newest orders first. Each call reads a bounded slice of your orders and returns the matches in it plus `next`. Pass `next` back as `cursor` to continue; the search is complete when `next` is `null`. A call can return no matches and still have a `next`.
     * Search order history
     */
    requestHistorySearch(requestParameters: RequestHistorySearchRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsActivate without sending the request
     * @param {string} orderid 
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsActivateRequestOpts(requestParameters: SmsActivateRequest): Promise<runtime.RequestOpts>;

    /**
     * This endpoint will forcefully activate an SMS to set it available for future resends, please keep in mind that these orders are NOT eligible for a refund after activating them.
     * @summary Activate SMS
     * @param {string} orderid 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsActivateRaw(requestParameters: SmsActivateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This endpoint will forcefully activate an SMS to set it available for future resends, please keep in mind that these orders are NOT eligible for a refund after activating them.
     * Activate SMS
     */
    smsActivate(requestParameters: SmsActivateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsAllStock without sending the request
     * @param {string} [country] Country retrieved from \\\&#39;\\\&#39;Country list\\\&quot; endpoint (optional)
     * @param {string} [service] Service retrieved from \\\&#39;\\\&#39;Service list\\\&quot; endpoint (optional)
     * @param {string} [pool] Pool retrieved from \\\&#39;\\\&#39;Pool list\\\&quot; endpoint (optional)
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsAllStockRequestOpts(requestParameters: SmsAllStockRequest): Promise<runtime.RequestOpts>;

    /**
     * Retrieves the one-time SMS stock for every country, service and pool, optionally filtered by `country`, `service` and `pool`. The API key is optional.  The unfiltered list is large and rebuilt once a minute. It is sent with `ETag`, `Last-Modified` and `Cache-Control` headers: send `If-None-Match` (or `If-Modified-Since`) with your next request and you get `304 Not Modified` with no body while the list has not changed.
     * @summary One-time stock for all services
     * @param {string} [country] Country retrieved from \\\&#39;\\\&#39;Country list\\\&quot; endpoint (optional)
     * @param {string} [service] Service retrieved from \\\&#39;\\\&#39;Service list\\\&quot; endpoint (optional)
     * @param {string} [pool] Pool retrieved from \\\&#39;\\\&#39;Pool list\\\&quot; endpoint (optional)
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsAllStockRaw(requestParameters: SmsAllStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieves the one-time SMS stock for every country, service and pool, optionally filtered by `country`, `service` and `pool`. The API key is optional.  The unfiltered list is large and rebuilt once a minute. It is sent with `ETag`, `Last-Modified` and `Cache-Control` headers: send `If-None-Match` (or `If-Modified-Since`) with your next request and you get `304 Not Modified` with no body while the list has not changed.
     * One-time stock for all services
     */
    smsAllStock(requestParameters: SmsAllStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsArchive without sending the request
     * @param {string} orderid The order code from the &#x60;Order SMS&#x60; endpoint.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsArchiveRequestOpts(requestParameters: SmsArchiveRequest): Promise<runtime.RequestOpts>;

    /**
     * Removes one finished order from your active orders. Nothing is refunded and the order stays in your history; `/sms/unarchive` brings it back. An order that is still waiting for an SMS cannot be archived: cancel it with `/sms/cancel` instead.
     * @summary Archive one order
     * @param {string} orderid The order code from the &#x60;Order SMS&#x60; endpoint.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsArchiveRaw(requestParameters: SmsArchiveRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Removes one finished order from your active orders. Nothing is refunded and the order stays in your history; `/sms/unarchive` brings it back. An order that is still waiting for an SMS cannot be archived: cancel it with `/sms/cancel` instead.
     * Archive one order
     */
    smsArchive(requestParameters: SmsArchiveRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsCancel without sending the request
     * @param {string} [orderid] 
     * @param {string} [orderids] 
     * @param {number} [expiry] 
     * @param {number} [ban] 
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsCancelRequestOpts(requestParameters: SmsCancelRequest): Promise<runtime.RequestOpts>;

    /**
     * Cancels an order. An order that has not received a code is cancelled and refunded. An order that already has its code cannot be refunded; it is only archived (removed from your active orders).  Both answer `success: 1`; `action` tells them apart: `refunded` or `archived`.  Send `orderids` (comma-separated, at most 100) to cancel several orders at once; the response then lists one result per order under `results`.
     * @summary Cancel SMS
     * @param {string} [orderid] 
     * @param {string} [orderids] 
     * @param {number} [expiry] 
     * @param {number} [ban] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsCancelRaw(requestParameters: SmsCancelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Cancels an order. An order that has not received a code is cancelled and refunded. An order that already has its code cannot be refunded; it is only archived (removed from your active orders).  Both answer `success: 1`; `action` tells them apart: `refunded` or `archived`.  Send `orderids` (comma-separated, at most 100) to cancel several orders at once; the response then lists one result per order under `results`.
     * Cancel SMS
     */
    smsCancel(requestParameters: SmsCancelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsCancelAll without sending the request
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsCancelAllRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * # Cancel your SMS order  ## Responses  | **Success** | {\"success\":1} | | **Fail** | {\"success\":0} |
     * @summary Cancel All SMS
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsCancelAllRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * # Cancel your SMS order  ## Responses  | **Success** | {\"success\":1} | | **Fail** | {\"success\":0} |
     * Cancel All SMS
     */
    smsCancelAll(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsCheck without sending the request
     * @param {string} orderid 
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsCheckRequestOpts(requestParameters: SmsCheckRequest): Promise<runtime.RequestOpts>;

    /**
     * You may run into ratelimits while using this endpoint for high rate requests, we recommend using /request/active instead as it will list all your orders at the same time.
     * @summary Check SMS
     * @param {string} orderid 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsCheckRaw(requestParameters: SmsCheckRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * You may run into ratelimits while using this endpoint for high rate requests, we recommend using /request/active instead as it will list all your orders at the same time.
     * Check SMS
     */
    smsCheck(requestParameters: SmsCheckRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsCheckResend without sending the request
     * @param {string} orderid 
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsCheckResendRequestOpts(requestParameters: SmsCheckResendRequest): Promise<runtime.RequestOpts>;

    /**
     * Check if the order can be resent or not.
     * @summary Check Resend
     * @param {string} orderid 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsCheckResendRaw(requestParameters: SmsCheckResendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Check if the order can be resent or not.
     * Check Resend
     */
    smsCheckResend(requestParameters: SmsCheckResendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsClearCache without sending the request
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsClearCacheRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * # Clear your previous SMS cache to allocate previous numbers again  ## Responses  | **Success** | {\"success\":1} |   | **Fail** | {\"success\":0} |
     * @summary Clear SMS Cache
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsClearCacheRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * # Clear your previous SMS cache to allocate previous numbers again  ## Responses  | **Success** | {\"success\":1} |   | **Fail** | {\"success\":0} |
     * Clear SMS Cache
     */
    smsClearCache(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsMissed without sending the request
     * @param {number} [phonenumber] Only return messages for this number, including the country code. Leave it out for all your numbers.
     * @param {number} [limit] Maximum number of messages. Defaults to 100, at most 500.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsMissedRequestOpts(requestParameters: SmsMissedRequest): Promise<runtime.RequestOpts>;

    /**
     * Some messages arrive on a number from your one-time orders but cannot finish the order, such as Ticketmaster and Seated codes, Hark reward payouts or Neon Money Talks messages. This returns those messages, the same ones the Missed SMS tool on the website shows. Only numbers from pool Foxtrot are covered.  The newest messages come first. `url`, `code` and `email` hold the first link, code and email address found in the message, or an empty string.
     * @summary Missed SMS
     * @param {number} [phonenumber] Only return messages for this number, including the country code. Leave it out for all your numbers.
     * @param {number} [limit] Maximum number of messages. Defaults to 100, at most 500.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsMissedRaw(requestParameters: SmsMissedRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Some messages arrive on a number from your one-time orders but cannot finish the order, such as Ticketmaster and Seated codes, Hark reward payouts or Neon Money Talks messages. This returns those messages, the same ones the Missed SMS tool on the website shows. Only numbers from pool Foxtrot are covered.  The newest messages come first. `url`, `code` and `email` hold the first link, code and email address found in the message, or an empty string.
     * Missed SMS
     */
    smsMissed(requestParameters: SmsMissedRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsReactivate without sending the request
     * @param {string} orderid 
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsReactivateRequestOpts(requestParameters: SmsReactivateRequest): Promise<runtime.RequestOpts>;

    /**
     * This endpoint will reactivate an order, please keep in mind that these orders are NOT eligible for a refund after activating them.
     * @summary Reactivate SMS
     * @param {string} orderid 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsReactivateRaw(requestParameters: SmsReactivateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * This endpoint will reactivate an order, please keep in mind that these orders are NOT eligible for a refund after activating them.
     * Reactivate SMS
     */
    smsReactivate(requestParameters: SmsReactivateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsResend without sending the request
     * @param {string} orderid 
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsResendRequestOpts(requestParameters: SmsResendRequest): Promise<runtime.RequestOpts>;

    /**
     * # Resend  Resend the order. Keep in mind that some pools will have a charge per resend. You can see whether the resend will have a charge using the \"Check Resend\" endpoint  ## Responses  | **Success** | {\"success\":1,\"message\":\"Number has been requested again\",\"resend\":0} |   | **Fail** | {\"success\":0,\"message\":\"Phonenumber could not be requested again, try later again.\",\"resend\":0} |
     * @summary Resend
     * @param {string} orderid 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsResendRaw(requestParameters: SmsResendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * # Resend  Resend the order. Keep in mind that some pools will have a charge per resend. You can see whether the resend will have a charge using the \"Check Resend\" endpoint  ## Responses  | **Success** | {\"success\":1,\"message\":\"Number has been requested again\",\"resend\":0} |   | **Fail** | {\"success\":0,\"message\":\"Phonenumber could not be requested again, try later again.\",\"resend\":0} |
     * Resend
     */
    smsResend(requestParameters: SmsResendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsStock without sending the request
     * @param {string} country Country retrieved from \\\&#39;\\\&#39;Country list\\\&quot; endpoint
     * @param {string} service Service retrieved from \\\&#39;\\\&#39;Service list\\\&quot; endpoint
     * @param {string} [pool] Pool retrieved from \\\&#39;\\\&#39;Pool list\\\&quot; endpoint
     * @param {number} [includePrice] 
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsStockRequestOpts(requestParameters: SmsStockRequest): Promise<runtime.RequestOpts>;

    /**
     * Retrieves the one-time SMS stock for a country and service, optionally for one pool.  ### Request Parameters  The API key is optional. Without it the request is limited to 20 calls a minute per IP address; with it the limit is 200 a minute.  ### Response  - `success` (integer): 1 when the stock could be read, 0 otherwise. - `amount` (integer): the numbers in stock.
     * @summary One-time SMS stock
     * @param {string} country Country retrieved from \\\&#39;\\\&#39;Country list\\\&quot; endpoint
     * @param {string} service Service retrieved from \\\&#39;\\\&#39;Service list\\\&quot; endpoint
     * @param {string} [pool] Pool retrieved from \\\&#39;\\\&#39;Pool list\\\&quot; endpoint
     * @param {number} [includePrice] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsStockRaw(requestParameters: SmsStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieves the one-time SMS stock for a country and service, optionally for one pool.  ### Request Parameters  The API key is optional. Without it the request is limited to 20 calls a minute per IP address; with it the limit is 200 a minute.  ### Response  - `success` (integer): 1 when the stock could be read, 0 otherwise. - `amount` (integer): the numbers in stock.
     * One-time SMS stock
     */
    smsStock(requestParameters: SmsStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for smsUnarchive without sending the request
     * @param {string} orderid The order ID retrieved from /purchase/sms
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsUnarchiveRequestOpts(requestParameters: SmsUnarchiveRequest): Promise<runtime.RequestOpts>;

    /**
     * Move an archived order back to your active orders, so it shows up in **Active orders** and on your dashboard again. Use **Archive all orders** to archive them.
     * @summary Unarchive order
     * @param {string} orderid The order ID retrieved from /purchase/sms
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof SMSApiInterface
     */
    smsUnarchiveRaw(requestParameters: SmsUnarchiveRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Move an archived order back to your active orders, so it shows up in **Active orders** and on your dashboard again. Use **Archive all orders** to archive them.
     * Unarchive order
     */
    smsUnarchive(requestParameters: SmsUnarchiveRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

}

/**
 * 
 */
export class SMSApi extends runtime.BaseAPI implements SMSApiInterface {

    /**
     * Creates request options for purchaseSms without sending the request
     */
    async purchaseSmsRequestOpts(requestParameters: PurchaseSmsRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling purchaseSms().'
            );
        }

        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (requestParameters['idempotencyKey'] != null) {
            headerParameters['Idempotency-Key'] = String(requestParameters['idempotencyKey']);
        }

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

        if (requestParameters['country'] != null) {
            formParams.append('country', requestParameters['country'] as any);
        }

        if (requestParameters['service'] != null) {
            formParams.append('service', requestParameters['service'] as any);
        }

        if (requestParameters['pool'] != null) {
            formParams.append('pool', requestParameters['pool'] as any);
        }

        if (requestParameters['maxPrice'] != null) {
            formParams.append('max_price', requestParameters['maxPrice'] as any);
        }

        if (requestParameters['pricingOption'] != null) {
            formParams.append('pricing_option', requestParameters['pricingOption'] as any);
        }

        if (requestParameters['quantity'] != null) {
            formParams.append('quantity', requestParameters['quantity'] as any);
        }

        if (requestParameters['areacode'] != null) {
            formParams.append('areacode', requestParameters['areacode'] as any);
        }

        if (requestParameters['exclude'] != null) {
            formParams.append('exclude', requestParameters['exclude'] as any);
        }

        if (requestParameters['createToken'] != null) {
            formParams.append('create_token', requestParameters['createToken'] as any);
        }

        if (requestParameters['activationType'] != null) {
            formParams.append('activation_type', requestParameters['activationType'] as any);
        }

        if (requestParameters['carrier'] != null) {
            formParams.append('carrier', requestParameters['carrier'] as any);
        }

        if (requestParameters['phonenumber'] != null) {
            formParams.append('phonenumber', requestParameters['phonenumber'] as any);
        }

        if (requestParameters['autoCountry'] != null) {
            formParams.append('auto_country', requestParameters['autoCountry'] as any);
        }

        if (requestParameters['response'] != null) {
            formParams.append('response', requestParameters['response'] as any);
        }

        if (requestParameters['software'] != null) {
            formParams.append('software', requestParameters['software'] as any);
        }


        let urlPath = `/purchase/sms`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Orders one or more numbers for a service.  ### Response shapes  Without `response=v2` the shape depends on `quantity`: one number returns the order object; several return a JSON array of order objects; if ordering stops part-way, an object with the orders bought so far under `\"0\"`, `\"1\"`, ... plus `message`.  With `response=v2` every case returns the same object:  - `success`: 1 when every requested number was ordered, otherwise 0 - `orders`: the orders that were placed (may be empty) - `failed`: the error that stopped the request, as a one-element list (empty on success) - `message`: a summary - `auto_country`: only with `auto_country=1`, the chosen country  `response=v2` is ignored together with `create_token=1`.  ### Pool  `pool` is a pool ID or name from the `Pool List` endpoint. A name that does not exist answers 400 with `type: INVALID_POOL`. Leave it out (or send it empty or `0`) for any pool.  ### Retrying safely  Send an `Idempotency-Key` header so a retry after a timeout cannot buy twice.
     * Order SMS
     */
    async purchaseSmsRaw(requestParameters: PurchaseSmsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.purchaseSmsRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Orders one or more numbers for a service.  ### Response shapes  Without `response=v2` the shape depends on `quantity`: one number returns the order object; several return a JSON array of order objects; if ordering stops part-way, an object with the orders bought so far under `\"0\"`, `\"1\"`, ... plus `message`.  With `response=v2` every case returns the same object:  - `success`: 1 when every requested number was ordered, otherwise 0 - `orders`: the orders that were placed (may be empty) - `failed`: the error that stopped the request, as a one-element list (empty on success) - `message`: a summary - `auto_country`: only with `auto_country=1`, the chosen country  `response=v2` is ignored together with `create_token=1`.  ### Pool  `pool` is a pool ID or name from the `Pool List` endpoint. A name that does not exist answers 400 with `type: INVALID_POOL`. Leave it out (or send it empty or `0`) for any pool.  ### Retrying safely  Send an `Idempotency-Key` header so a retry after a timeout cannot buy twice.
     * Order SMS
     */
    async purchaseSms(requestParameters: PurchaseSmsRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.purchaseSmsRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestActive without sending the request
     */
    async requestActiveRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/request/active`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * The recommended endpoint to retrieve your current active orders, this will display all your orders at the same time. We recommend using this endpoint to iterate through your active orders to retrieve your SMS messages.
     * Active orders
     */
    async requestActiveRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestActiveRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * The recommended endpoint to retrieve your current active orders, this will display all your orders at the same time. We recommend using this endpoint to iterate through your active orders to retrieve your SMS messages.
     * Active orders
     */
    async requestActive(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestActiveRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestArchive without sending the request
     */
    async requestArchiveRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/request/archive`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * This API endpoint is used to archive a request in the SMS Pool system. The HTTP POST request should be sent to `https://api.smspool.net/request/archive`.  ### Request Parameters  The \\`key\\` parameter is required for this endpoint, this is your API key.  ### Response  The response for this API endpoint will have a status code of 200, indicating a successful request. The response body will be in JSON format and will contain the following properties:  - `success` (integer): A flag indicating the success of the request. A value of 0 indicates failure. - `message` (string): An optional message providing additional information about the request. In this case, the message is empty.       Please note that the response may contain additional properties not mentioned here, but they can be ignored for the purpose of this documentation.
     * Archive all orders
     */
    async requestArchiveRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestArchiveRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint is used to archive a request in the SMS Pool system. The HTTP POST request should be sent to `https://api.smspool.net/request/archive`.  ### Request Parameters  The \\`key\\` parameter is required for this endpoint, this is your API key.  ### Response  The response for this API endpoint will have a status code of 200, indicating a successful request. The response body will be in JSON format and will contain the following properties:  - `success` (integer): A flag indicating the success of the request. A value of 0 indicates failure. - `message` (string): An optional message providing additional information about the request. In this case, the message is empty.       Please note that the response may contain additional properties not mentioned here, but they can be ignored for the purpose of this documentation.
     * Archive all orders
     */
    async requestArchive(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestArchiveRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestAreacodes without sending the request
     */
    async requestAreacodesRequestOpts(requestParameters: RequestAreacodesRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling requestAreacodes().'
            );
        }

        if (requestParameters['country'] == null) {
            throw new runtime.RequiredError(
                'country',
                'Required parameter "country" was null or undefined when calling requestAreacodes().'
            );
        }

        if (requestParameters['pool'] == null) {
            throw new runtime.RequiredError(
                'pool',
                'Required parameter "pool" was null or undefined when calling requestAreacodes().'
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


        let urlPath = `/request/areacodes`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Request available areacodes
     */
    async requestAreacodesRaw(requestParameters: RequestAreacodesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestAreacodesRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Request available areacodes
     */
    async requestAreacodes(requestParameters: RequestAreacodesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestAreacodesRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestHistory without sending the request
     */
    async requestHistoryRequestOpts(requestParameters: RequestHistoryRequest): Promise<runtime.RequestOpts> {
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

        if (requestParameters['start'] != null) {
            formParams.append('start', requestParameters['start'] as any);
        }

        if (requestParameters['length'] != null) {
            formParams.append('length', requestParameters['length'] as any);
        }

        if (requestParameters['search'] != null) {
            formParams.append('search', requestParameters['search'] as any);
        }


        let urlPath = `/request/history`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * This API endpoint is used to retrieve the history of SMS requests. It is an HTTP POST request that should be made to the following URL: `https://api.smspool.net/request/history`.  The request requires the \\`key\\` parameter which is your API key.  The response returned by the API is a JSON array. Each element in the array represents a historical SMS request and contains the following properties:  - `cost`: The cost of the SMS request. - `order_code`: The order code associated with the SMS request. - `phonenumber`: The phone number to which the SMS was sent. - `code`: The code associated with the SMS request. - `full_code`: The full code associated with the SMS request. - `short_name`: The short name associated with the SMS request. - `service`: The service associated with the SMS request. - `status`: The status of the SMS request. - `pool`: The pool associated with the SMS request. - `timestamp`: The timestamp of the SMS request. - `completed_on`: The completion date of the SMS request. - `expiry`: The expiry time of the SMS request. - `time_left`: The time left for the SMS request to expire.       Please note that the values for the properties are not provided in the response example, so they may be empty or null.  The last execution of this API request returned a response with a status code of 200, indicating a successful execution. The response body contained an array of SMS request history objects.  Please refer to the API documentation for more details on how to use this endpoint and interpret the response.
     * Order History
     */
    async requestHistoryRaw(requestParameters: RequestHistoryRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestHistoryRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This API endpoint is used to retrieve the history of SMS requests. It is an HTTP POST request that should be made to the following URL: `https://api.smspool.net/request/history`.  The request requires the \\`key\\` parameter which is your API key.  The response returned by the API is a JSON array. Each element in the array represents a historical SMS request and contains the following properties:  - `cost`: The cost of the SMS request. - `order_code`: The order code associated with the SMS request. - `phonenumber`: The phone number to which the SMS was sent. - `code`: The code associated with the SMS request. - `full_code`: The full code associated with the SMS request. - `short_name`: The short name associated with the SMS request. - `service`: The service associated with the SMS request. - `status`: The status of the SMS request. - `pool`: The pool associated with the SMS request. - `timestamp`: The timestamp of the SMS request. - `completed_on`: The completion date of the SMS request. - `expiry`: The expiry time of the SMS request. - `time_left`: The time left for the SMS request to expire.       Please note that the values for the properties are not provided in the response example, so they may be empty or null.  The last execution of this API request returned a response with a status code of 200, indicating a successful execution. The response body contained an array of SMS request history objects.  Please refer to the API documentation for more details on how to use this endpoint and interpret the response.
     * Order History
     */
    async requestHistory(requestParameters: RequestHistoryRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestHistoryRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestHistorySearch without sending the request
     */
    async requestHistorySearchRequestOpts(requestParameters: RequestHistorySearchRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['search'] == null) {
            throw new runtime.RequiredError(
                'search',
                'Required parameter "search" was null or undefined when calling requestHistorySearch().'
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

        if (requestParameters['search'] != null) {
            formParams.append('search', requestParameters['search'] as any);
        }

        if (requestParameters['cursor'] != null) {
            formParams.append('cursor', requestParameters['cursor'] as any);
        }

        if (requestParameters['limit'] != null) {
            formParams.append('limit', requestParameters['limit'] as any);
        }


        let urlPath = `/request/history_search`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * One step of a search through your order history, newest orders first. Each call reads a bounded slice of your orders and returns the matches in it plus `next`. Pass `next` back as `cursor` to continue; the search is complete when `next` is `null`. A call can return no matches and still have a `next`.
     * Search order history
     */
    async requestHistorySearchRaw(requestParameters: RequestHistorySearchRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestHistorySearchRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * One step of a search through your order history, newest orders first. Each call reads a bounded slice of your orders and returns the matches in it plus `next`. Pass `next` back as `cursor` to continue; the search is complete when `next` is `null`. A call can return no matches and still have a `next`.
     * Search order history
     */
    async requestHistorySearch(requestParameters: RequestHistorySearchRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestHistorySearchRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsActivate without sending the request
     */
    async smsActivateRequestOpts(requestParameters: SmsActivateRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling smsActivate().'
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


        let urlPath = `/sms/activate`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * This endpoint will forcefully activate an SMS to set it available for future resends, please keep in mind that these orders are NOT eligible for a refund after activating them.
     * Activate SMS
     */
    async smsActivateRaw(requestParameters: SmsActivateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsActivateRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This endpoint will forcefully activate an SMS to set it available for future resends, please keep in mind that these orders are NOT eligible for a refund after activating them.
     * Activate SMS
     */
    async smsActivate(requestParameters: SmsActivateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsActivateRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsAllStock without sending the request
     */
    async smsAllStockRequestOpts(requestParameters: SmsAllStockRequest): Promise<runtime.RequestOpts> {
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

        if (requestParameters['country'] != null) {
            formParams.append('country', requestParameters['country'] as any);
        }

        if (requestParameters['service'] != null) {
            formParams.append('service', requestParameters['service'] as any);
        }

        if (requestParameters['pool'] != null) {
            formParams.append('pool', requestParameters['pool'] as any);
        }


        let urlPath = `/sms/all_stock`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Retrieves the one-time SMS stock for every country, service and pool, optionally filtered by `country`, `service` and `pool`. The API key is optional.  The unfiltered list is large and rebuilt once a minute. It is sent with `ETag`, `Last-Modified` and `Cache-Control` headers: send `If-None-Match` (or `If-Modified-Since`) with your next request and you get `304 Not Modified` with no body while the list has not changed.
     * One-time stock for all services
     */
    async smsAllStockRaw(requestParameters: SmsAllStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsAllStockRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieves the one-time SMS stock for every country, service and pool, optionally filtered by `country`, `service` and `pool`. The API key is optional.  The unfiltered list is large and rebuilt once a minute. It is sent with `ETag`, `Last-Modified` and `Cache-Control` headers: send `If-None-Match` (or `If-Modified-Since`) with your next request and you get `304 Not Modified` with no body while the list has not changed.
     * One-time stock for all services
     */
    async smsAllStock(requestParameters: SmsAllStockRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsAllStockRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsArchive without sending the request
     */
    async smsArchiveRequestOpts(requestParameters: SmsArchiveRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling smsArchive().'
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


        let urlPath = `/sms/archive`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Removes one finished order from your active orders. Nothing is refunded and the order stays in your history; `/sms/unarchive` brings it back. An order that is still waiting for an SMS cannot be archived: cancel it with `/sms/cancel` instead.
     * Archive one order
     */
    async smsArchiveRaw(requestParameters: SmsArchiveRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsArchiveRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Removes one finished order from your active orders. Nothing is refunded and the order stays in your history; `/sms/unarchive` brings it back. An order that is still waiting for an SMS cannot be archived: cancel it with `/sms/cancel` instead.
     * Archive one order
     */
    async smsArchive(requestParameters: SmsArchiveRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsArchiveRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsCancel without sending the request
     */
    async smsCancelRequestOpts(requestParameters: SmsCancelRequest): Promise<runtime.RequestOpts> {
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

        if (requestParameters['orderids'] != null) {
            formParams.append('orderids', requestParameters['orderids'] as any);
        }

        if (requestParameters['expiry'] != null) {
            formParams.append('expiry', requestParameters['expiry'] as any);
        }

        if (requestParameters['ban'] != null) {
            formParams.append('ban', requestParameters['ban'] as any);
        }


        let urlPath = `/sms/cancel`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Cancels an order. An order that has not received a code is cancelled and refunded. An order that already has its code cannot be refunded; it is only archived (removed from your active orders).  Both answer `success: 1`; `action` tells them apart: `refunded` or `archived`.  Send `orderids` (comma-separated, at most 100) to cancel several orders at once; the response then lists one result per order under `results`.
     * Cancel SMS
     */
    async smsCancelRaw(requestParameters: SmsCancelRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsCancelRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Cancels an order. An order that has not received a code is cancelled and refunded. An order that already has its code cannot be refunded; it is only archived (removed from your active orders).  Both answer `success: 1`; `action` tells them apart: `refunded` or `archived`.  Send `orderids` (comma-separated, at most 100) to cancel several orders at once; the response then lists one result per order under `results`.
     * Cancel SMS
     */
    async smsCancel(requestParameters: SmsCancelRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsCancelRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsCancelAll without sending the request
     */
    async smsCancelAllRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/sms/cancel_all`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * # Cancel your SMS order  ## Responses  | **Success** | {\"success\":1} | | **Fail** | {\"success\":0} |
     * Cancel All SMS
     */
    async smsCancelAllRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsCancelAllRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * # Cancel your SMS order  ## Responses  | **Success** | {\"success\":1} | | **Fail** | {\"success\":0} |
     * Cancel All SMS
     */
    async smsCancelAll(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsCancelAllRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsCheck without sending the request
     */
    async smsCheckRequestOpts(requestParameters: SmsCheckRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling smsCheck().'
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


        let urlPath = `/sms/check`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * You may run into ratelimits while using this endpoint for high rate requests, we recommend using /request/active instead as it will list all your orders at the same time.
     * Check SMS
     */
    async smsCheckRaw(requestParameters: SmsCheckRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsCheckRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * You may run into ratelimits while using this endpoint for high rate requests, we recommend using /request/active instead as it will list all your orders at the same time.
     * Check SMS
     */
    async smsCheck(requestParameters: SmsCheckRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsCheckRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsCheckResend without sending the request
     */
    async smsCheckResendRequestOpts(requestParameters: SmsCheckResendRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling smsCheckResend().'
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


        let urlPath = `/sms/check_resend`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Check if the order can be resent or not.
     * Check Resend
     */
    async smsCheckResendRaw(requestParameters: SmsCheckResendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsCheckResendRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Check if the order can be resent or not.
     * Check Resend
     */
    async smsCheckResend(requestParameters: SmsCheckResendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsCheckResendRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsClearCache without sending the request
     */
    async smsClearCacheRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/sms/clear_cache`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * # Clear your previous SMS cache to allocate previous numbers again  ## Responses  | **Success** | {\"success\":1} |   | **Fail** | {\"success\":0} |
     * Clear SMS Cache
     */
    async smsClearCacheRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsClearCacheRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * # Clear your previous SMS cache to allocate previous numbers again  ## Responses  | **Success** | {\"success\":1} |   | **Fail** | {\"success\":0} |
     * Clear SMS Cache
     */
    async smsClearCache(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsClearCacheRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsMissed without sending the request
     */
    async smsMissedRequestOpts(requestParameters: SmsMissedRequest): Promise<runtime.RequestOpts> {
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

        if (requestParameters['phonenumber'] != null) {
            formParams.append('phonenumber', requestParameters['phonenumber'] as any);
        }

        if (requestParameters['limit'] != null) {
            formParams.append('limit', requestParameters['limit'] as any);
        }


        let urlPath = `/sms/missed`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Some messages arrive on a number from your one-time orders but cannot finish the order, such as Ticketmaster and Seated codes, Hark reward payouts or Neon Money Talks messages. This returns those messages, the same ones the Missed SMS tool on the website shows. Only numbers from pool Foxtrot are covered.  The newest messages come first. `url`, `code` and `email` hold the first link, code and email address found in the message, or an empty string.
     * Missed SMS
     */
    async smsMissedRaw(requestParameters: SmsMissedRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsMissedRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Some messages arrive on a number from your one-time orders but cannot finish the order, such as Ticketmaster and Seated codes, Hark reward payouts or Neon Money Talks messages. This returns those messages, the same ones the Missed SMS tool on the website shows. Only numbers from pool Foxtrot are covered.  The newest messages come first. `url`, `code` and `email` hold the first link, code and email address found in the message, or an empty string.
     * Missed SMS
     */
    async smsMissed(requestParameters: SmsMissedRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsMissedRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsReactivate without sending the request
     */
    async smsReactivateRequestOpts(requestParameters: SmsReactivateRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling smsReactivate().'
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


        let urlPath = `/sms/reactivate`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * This endpoint will reactivate an order, please keep in mind that these orders are NOT eligible for a refund after activating them.
     * Reactivate SMS
     */
    async smsReactivateRaw(requestParameters: SmsReactivateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsReactivateRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * This endpoint will reactivate an order, please keep in mind that these orders are NOT eligible for a refund after activating them.
     * Reactivate SMS
     */
    async smsReactivate(requestParameters: SmsReactivateRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsReactivateRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsResend without sending the request
     */
    async smsResendRequestOpts(requestParameters: SmsResendRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling smsResend().'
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


        let urlPath = `/sms/resend`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * # Resend  Resend the order. Keep in mind that some pools will have a charge per resend. You can see whether the resend will have a charge using the \"Check Resend\" endpoint  ## Responses  | **Success** | {\"success\":1,\"message\":\"Number has been requested again\",\"resend\":0} |   | **Fail** | {\"success\":0,\"message\":\"Phonenumber could not be requested again, try later again.\",\"resend\":0} |
     * Resend
     */
    async smsResendRaw(requestParameters: SmsResendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsResendRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * # Resend  Resend the order. Keep in mind that some pools will have a charge per resend. You can see whether the resend will have a charge using the \"Check Resend\" endpoint  ## Responses  | **Success** | {\"success\":1,\"message\":\"Number has been requested again\",\"resend\":0} |   | **Fail** | {\"success\":0,\"message\":\"Phonenumber could not be requested again, try later again.\",\"resend\":0} |
     * Resend
     */
    async smsResend(requestParameters: SmsResendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsResendRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsStock without sending the request
     */
    async smsStockRequestOpts(requestParameters: SmsStockRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['country'] == null) {
            throw new runtime.RequiredError(
                'country',
                'Required parameter "country" was null or undefined when calling smsStock().'
            );
        }

        if (requestParameters['service'] == null) {
            throw new runtime.RequiredError(
                'service',
                'Required parameter "service" was null or undefined when calling smsStock().'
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

        if (requestParameters['country'] != null) {
            formParams.append('country', requestParameters['country'] as any);
        }

        if (requestParameters['service'] != null) {
            formParams.append('service', requestParameters['service'] as any);
        }

        if (requestParameters['pool'] != null) {
            formParams.append('pool', requestParameters['pool'] as any);
        }

        if (requestParameters['includePrice'] != null) {
            formParams.append('include_price', requestParameters['includePrice'] as any);
        }


        let urlPath = `/sms/stock`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Retrieves the one-time SMS stock for a country and service, optionally for one pool.  ### Request Parameters  The API key is optional. Without it the request is limited to 20 calls a minute per IP address; with it the limit is 200 a minute.  ### Response  - `success` (integer): 1 when the stock could be read, 0 otherwise. - `amount` (integer): the numbers in stock.
     * One-time SMS stock
     */
    async smsStockRaw(requestParameters: SmsStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsStockRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieves the one-time SMS stock for a country and service, optionally for one pool.  ### Request Parameters  The API key is optional. Without it the request is limited to 20 calls a minute per IP address; with it the limit is 200 a minute.  ### Response  - `success` (integer): 1 when the stock could be read, 0 otherwise. - `amount` (integer): the numbers in stock.
     * One-time SMS stock
     */
    async smsStock(requestParameters: SmsStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsStockRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for smsUnarchive without sending the request
     */
    async smsUnarchiveRequestOpts(requestParameters: SmsUnarchiveRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['orderid'] == null) {
            throw new runtime.RequiredError(
                'orderid',
                'Required parameter "orderid" was null or undefined when calling smsUnarchive().'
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


        let urlPath = `/sms/unarchive`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Move an archived order back to your active orders, so it shows up in **Active orders** and on your dashboard again. Use **Archive all orders** to archive them.
     * Unarchive order
     */
    async smsUnarchiveRaw(requestParameters: SmsUnarchiveRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.smsUnarchiveRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Move an archived order back to your active orders, so it shows up in **Active orders** and on your dashboard again. Use **Archive all orders** to archive them.
     * Unarchive order
     */
    async smsUnarchive(requestParameters: SmsUnarchiveRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.smsUnarchiveRaw(requestParameters, initOverrides);
        return await response.value();
    }

}
