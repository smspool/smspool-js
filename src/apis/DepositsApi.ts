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

export interface RequestAddressRequest {
    /**
     * The deposit method: a `name` from `/request/payment_methods`, such as `BTC` or `USDT.TRON`
     */
    method: string;
}

/**
 * DepositsApi - interface
 * 
 * @export
 * @interface DepositsApiInterface
 */
export interface DepositsApiInterface {
    /**
     * Creates request options for requestAddress without sending the request
     * @param {string} method The deposit method: a &#x60;name&#x60; from &#x60;/request/payment_methods&#x60;, such as &#x60;BTC&#x60; or &#x60;USDT.TRON&#x60;
     * @throws {RequiredError}
     * @memberof DepositsApiInterface
     */
    requestAddressRequestOpts(requestParameters: RequestAddressRequest): Promise<runtime.RequestOpts>;

    /**
     * Returns your deposit address for a cryptocurrency, and creates it on the first call. What you send to the address is added to your balance once the payment confirms, less the method\'s fee.  You have one address per method. Later calls return the same address, so you can store it and reuse it for every deposit. An address can be replaced, for example by you on the [deposit page](https://www.smspool.net/balance/deposit); the address it replaced still credits your balance.  Send only the method\'s coin, on the method\'s network. Any other coin or network sent to the address is permanently lost.  An extra API key needs Full access for this endpoint. A Read only or Orders key is refused with `API_KEY_SCOPE`.  ### Response  - `success`: `1` when an address is returned. - `address`: the address to send to. - `minimum_deposit`: the smallest deposit in USD; `0` means there is none. A smaller payment is not credited. - `minimum_coin`, `minimum_ticker` and `minimum_label`: on some methods only. The minimum in the coin (`null` while the exchange rate is unknown), the coin\'s ticker, and the minimum as text. On these methods a smaller payment waits at the payment processor until you send the rest. - `fee_percent` and `fee_fixed`: the fee taken from each deposit, as a percentage of the amount plus a fixed amount in USD. - `fee_label`: the fee as text; empty when there is no fee. - `fee_live`: `true` when `fee_fixed` is an estimate of the network\'s current cost. The fee is then worked out again when your payment is credited and can be a little higher or lower.  ### When there is no address  These all answer with HTTP 200, so check for `address`:  - A method that is paid through a hosted checkout page has no address. The response has no `success` or `address`; it has a field named `create_..._form` set to `1`, and the fee fields. Deposit with such a method on the website. - `success: 0` with `Invalid payment method`: `method` is not the name of an active deposit method. - `success: 0` with `Failed to generate your address, please try again later!`: the payment processor did not issue an address. Try again later, or use another method.
     * @summary Deposit address
     * @param {string} method The deposit method: a &#x60;name&#x60; from &#x60;/request/payment_methods&#x60;, such as &#x60;BTC&#x60; or &#x60;USDT.TRON&#x60;
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DepositsApiInterface
     */
    requestAddressRaw(requestParameters: RequestAddressRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Returns your deposit address for a cryptocurrency, and creates it on the first call. What you send to the address is added to your balance once the payment confirms, less the method\'s fee.  You have one address per method. Later calls return the same address, so you can store it and reuse it for every deposit. An address can be replaced, for example by you on the [deposit page](https://www.smspool.net/balance/deposit); the address it replaced still credits your balance.  Send only the method\'s coin, on the method\'s network. Any other coin or network sent to the address is permanently lost.  An extra API key needs Full access for this endpoint. A Read only or Orders key is refused with `API_KEY_SCOPE`.  ### Response  - `success`: `1` when an address is returned. - `address`: the address to send to. - `minimum_deposit`: the smallest deposit in USD; `0` means there is none. A smaller payment is not credited. - `minimum_coin`, `minimum_ticker` and `minimum_label`: on some methods only. The minimum in the coin (`null` while the exchange rate is unknown), the coin\'s ticker, and the minimum as text. On these methods a smaller payment waits at the payment processor until you send the rest. - `fee_percent` and `fee_fixed`: the fee taken from each deposit, as a percentage of the amount plus a fixed amount in USD. - `fee_label`: the fee as text; empty when there is no fee. - `fee_live`: `true` when `fee_fixed` is an estimate of the network\'s current cost. The fee is then worked out again when your payment is credited and can be a little higher or lower.  ### When there is no address  These all answer with HTTP 200, so check for `address`:  - A method that is paid through a hosted checkout page has no address. The response has no `success` or `address`; it has a field named `create_..._form` set to `1`, and the fee fields. Deposit with such a method on the website. - `success: 0` with `Invalid payment method`: `method` is not the name of an active deposit method. - `success: 0` with `Failed to generate your address, please try again later!`: the payment processor did not issue an address. Try again later, or use another method.
     * Deposit address
     */
    requestAddress(requestParameters: RequestAddressRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for requestPaymentMethods without sending the request
     * @throws {RequiredError}
     * @memberof DepositsApiInterface
     */
    requestPaymentMethodsRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * Lists the cryptocurrencies you can deposit with, one entry per coin and network. It needs no API key.  Pass an entry\'s `name` as `method` to `/request/address` to get your deposit address for it.  ### Response  A JSON array. Each entry has:  - `name`: the method\'s identifier. A coin that runs on several networks has one entry per network, named `COIN.NETWORK` (`USDT.TRON`). - `display_name`: the name shown on the website. - `category_name`: the group the method is listed under. - `minimum_deposit`: the smallest deposit in USD; `0` means there is none. - `fee_percent` and `fee_fixed`: the fee taken from a deposit, as a percentage of the amount plus a fixed amount in USD.  The other fields are for internal use and can change without notice.  For some methods the minimum and the fixed fee follow the network\'s current cost. `/request/address` returns the figures that apply at that moment, so use those when they differ from this list.
     * @summary Deposit methods
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof DepositsApiInterface
     */
    requestPaymentMethodsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Lists the cryptocurrencies you can deposit with, one entry per coin and network. It needs no API key.  Pass an entry\'s `name` as `method` to `/request/address` to get your deposit address for it.  ### Response  A JSON array. Each entry has:  - `name`: the method\'s identifier. A coin that runs on several networks has one entry per network, named `COIN.NETWORK` (`USDT.TRON`). - `display_name`: the name shown on the website. - `category_name`: the group the method is listed under. - `minimum_deposit`: the smallest deposit in USD; `0` means there is none. - `fee_percent` and `fee_fixed`: the fee taken from a deposit, as a percentage of the amount plus a fixed amount in USD.  The other fields are for internal use and can change without notice.  For some methods the minimum and the fixed fee follow the network\'s current cost. `/request/address` returns the figures that apply at that moment, so use those when they differ from this list.
     * Deposit methods
     */
    requestPaymentMethods(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

}

/**
 * 
 */
export class DepositsApi extends runtime.BaseAPI implements DepositsApiInterface {

    /**
     * Creates request options for requestAddress without sending the request
     */
    async requestAddressRequestOpts(requestParameters: RequestAddressRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['method'] == null) {
            throw new runtime.RequiredError(
                'method',
                'Required parameter "method" was null or undefined when calling requestAddress().'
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

        if (requestParameters['method'] != null) {
            formParams.append('method', requestParameters['method'] as any);
        }


        let urlPath = `/request/address`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Returns your deposit address for a cryptocurrency, and creates it on the first call. What you send to the address is added to your balance once the payment confirms, less the method\'s fee.  You have one address per method. Later calls return the same address, so you can store it and reuse it for every deposit. An address can be replaced, for example by you on the [deposit page](https://www.smspool.net/balance/deposit); the address it replaced still credits your balance.  Send only the method\'s coin, on the method\'s network. Any other coin or network sent to the address is permanently lost.  An extra API key needs Full access for this endpoint. A Read only or Orders key is refused with `API_KEY_SCOPE`.  ### Response  - `success`: `1` when an address is returned. - `address`: the address to send to. - `minimum_deposit`: the smallest deposit in USD; `0` means there is none. A smaller payment is not credited. - `minimum_coin`, `minimum_ticker` and `minimum_label`: on some methods only. The minimum in the coin (`null` while the exchange rate is unknown), the coin\'s ticker, and the minimum as text. On these methods a smaller payment waits at the payment processor until you send the rest. - `fee_percent` and `fee_fixed`: the fee taken from each deposit, as a percentage of the amount plus a fixed amount in USD. - `fee_label`: the fee as text; empty when there is no fee. - `fee_live`: `true` when `fee_fixed` is an estimate of the network\'s current cost. The fee is then worked out again when your payment is credited and can be a little higher or lower.  ### When there is no address  These all answer with HTTP 200, so check for `address`:  - A method that is paid through a hosted checkout page has no address. The response has no `success` or `address`; it has a field named `create_..._form` set to `1`, and the fee fields. Deposit with such a method on the website. - `success: 0` with `Invalid payment method`: `method` is not the name of an active deposit method. - `success: 0` with `Failed to generate your address, please try again later!`: the payment processor did not issue an address. Try again later, or use another method.
     * Deposit address
     */
    async requestAddressRaw(requestParameters: RequestAddressRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestAddressRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Returns your deposit address for a cryptocurrency, and creates it on the first call. What you send to the address is added to your balance once the payment confirms, less the method\'s fee.  You have one address per method. Later calls return the same address, so you can store it and reuse it for every deposit. An address can be replaced, for example by you on the [deposit page](https://www.smspool.net/balance/deposit); the address it replaced still credits your balance.  Send only the method\'s coin, on the method\'s network. Any other coin or network sent to the address is permanently lost.  An extra API key needs Full access for this endpoint. A Read only or Orders key is refused with `API_KEY_SCOPE`.  ### Response  - `success`: `1` when an address is returned. - `address`: the address to send to. - `minimum_deposit`: the smallest deposit in USD; `0` means there is none. A smaller payment is not credited. - `minimum_coin`, `minimum_ticker` and `minimum_label`: on some methods only. The minimum in the coin (`null` while the exchange rate is unknown), the coin\'s ticker, and the minimum as text. On these methods a smaller payment waits at the payment processor until you send the rest. - `fee_percent` and `fee_fixed`: the fee taken from each deposit, as a percentage of the amount plus a fixed amount in USD. - `fee_label`: the fee as text; empty when there is no fee. - `fee_live`: `true` when `fee_fixed` is an estimate of the network\'s current cost. The fee is then worked out again when your payment is credited and can be a little higher or lower.  ### When there is no address  These all answer with HTTP 200, so check for `address`:  - A method that is paid through a hosted checkout page has no address. The response has no `success` or `address`; it has a field named `create_..._form` set to `1`, and the fee fields. Deposit with such a method on the website. - `success: 0` with `Invalid payment method`: `method` is not the name of an active deposit method. - `success: 0` with `Failed to generate your address, please try again later!`: the payment processor did not issue an address. Try again later, or use another method.
     * Deposit address
     */
    async requestAddress(requestParameters: RequestAddressRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestAddressRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for requestPaymentMethods without sending the request
     */
    async requestPaymentMethodsRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};


        let urlPath = `/request/payment_methods`;

        return {
            path: urlPath,
            method: 'GET',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * Lists the cryptocurrencies you can deposit with, one entry per coin and network. It needs no API key.  Pass an entry\'s `name` as `method` to `/request/address` to get your deposit address for it.  ### Response  A JSON array. Each entry has:  - `name`: the method\'s identifier. A coin that runs on several networks has one entry per network, named `COIN.NETWORK` (`USDT.TRON`). - `display_name`: the name shown on the website. - `category_name`: the group the method is listed under. - `minimum_deposit`: the smallest deposit in USD; `0` means there is none. - `fee_percent` and `fee_fixed`: the fee taken from a deposit, as a percentage of the amount plus a fixed amount in USD.  The other fields are for internal use and can change without notice.  For some methods the minimum and the fixed fee follow the network\'s current cost. `/request/address` returns the figures that apply at that moment, so use those when they differ from this list.
     * Deposit methods
     */
    async requestPaymentMethodsRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.requestPaymentMethodsRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Lists the cryptocurrencies you can deposit with, one entry per coin and network. It needs no API key.  Pass an entry\'s `name` as `method` to `/request/address` to get your deposit address for it.  ### Response  A JSON array. Each entry has:  - `name`: the method\'s identifier. A coin that runs on several networks has one entry per network, named `COIN.NETWORK` (`USDT.TRON`). - `display_name`: the name shown on the website. - `category_name`: the group the method is listed under. - `minimum_deposit`: the smallest deposit in USD; `0` means there is none. - `fee_percent` and `fee_fixed`: the fee taken from a deposit, as a percentage of the amount plus a fixed amount in USD.  The other fields are for internal use and can change without notice.  For some methods the minimum and the fixed fee follow the network\'s current cost. `/request/address` returns the figures that apply at that moment, so use those when they differ from this list.
     * Deposit methods
     */
    async requestPaymentMethods(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.requestPaymentMethodsRaw(initOverrides);
        return await response.value();
    }

}
