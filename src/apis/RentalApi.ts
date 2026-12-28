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

export interface PurchaseRentalRequest {
    /**
     * Rental ID retrieved from Retrieve Rental IDs
     */
    id: number;
    /**
     * 
     */
    days: number;
    /**
     * 
     */
    idempotencyKey?: string;
    /**
     * Optional value on which service you\'d purchase the rental for
     */
    serviceId?: number;
    /**
     * Create a rental token which allows you to share this specific rental
     */
    createToken?: number;
    /**
     * 
     */
    city?: string;
    /**
     * 
     */
    state?: string;
    /**
     * 
     */
    zipcode?: string;
}

export interface RentalAutoExtendRequest {
    /**
     * The retrieved rental code from the `Order rental` endpoint.
     */
    rentalCode: string;
}

export interface RentalExtendRequest {
    /**
     * 
     */
    days: number;
    /**
     * The retrieved rental code from the `Order rental` endpoint.
     */
    rentalCode: string;
}

export interface RentalInfoRequest {
    /**
     * The retrieved rental code from the `Order rental` endpoint.
     */
    rentalCode: string;
}

export interface RentalRefundRequest {
    /**
     * The retrieved rental code from the `Order rental` endpoint.
     */
    rentalCode: string;
}

export interface RentalResetRequest {
    /**
     * The retrieved rental code from the `Order rental` endpoint.
     */
    rentalCode: string;
}

export interface RentalRetrieveAllRequest {
    /**
     * Choose whether the rental is extendable or not with a 0 or 1
     */
    type: number;
}

export interface RentalRetrieveMessagesRequest {
    /**
     * The retrieved rental code from the `Order rental` endpoint.
     */
    rentalCode: string;
}

export interface RentalRetrievePricingRequest {
    /**
     * The rental ID retrieved from `Retrieve Rental IDs`
     */
    id: number;
    /**
     * Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     */
    service?: string;
}

export interface RentalRetrieveServicesRequest {
    /**
     * The rental ID retrieved from `Retrieve Rental IDs`
     */
    rental?: number;
}

export interface RentalRetrieveStatusRequest {
    /**
     * The retrieved rental code from the `Order rental` endpoint.
     */
    rentalCode: string;
}

export interface RentalServicePriceRequest {
    /**
     * The rental ID retrieved from `Retrieve Rental IDs`
     */
    id: number;
    /**
     * The service ID retrieved from `Retrieve Rental Services`
     */
    serviceId: number;
}

export interface RentalStockRequest {
    /**
     * The rental ID retrieved from `Retrieve Rental IDs`
     */
    id: number;
    /**
     * 
     */
    days: number;
    /**
     * 
     */
    serviceId?: number;
}

/**
 * RentalApi - interface
 * 
 * @export
 * @interface RentalApiInterface
 */
export interface RentalApiInterface {
    /**
     * Creates request options for purchaseRental without sending the request
     * @param {number} id Rental ID retrieved from Retrieve Rental IDs
     * @param {number} days 
     * @param {string} [idempotencyKey] 
     * @param {number} [serviceId] Optional value on which service you\\\&#39;d purchase the rental for
     * @param {number} [createToken] Create a rental token which allows you to share this specific rental
     * @param {string} [city] 
     * @param {string} [state] 
     * @param {string} [zipcode] 
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    purchaseRentalRequestOpts(requestParameters: PurchaseRentalRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Order Rental
     * @param {number} id Rental ID retrieved from Retrieve Rental IDs
     * @param {number} days 
     * @param {string} [idempotencyKey] 
     * @param {number} [serviceId] Optional value on which service you\\\&#39;d purchase the rental for
     * @param {number} [createToken] Create a rental token which allows you to share this specific rental
     * @param {string} [city] 
     * @param {string} [state] 
     * @param {string} [zipcode] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    purchaseRentalRaw(requestParameters: PurchaseRentalRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Order Rental
     */
    purchaseRental(requestParameters: PurchaseRentalRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalAutoExtend without sending the request
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalAutoExtendRequestOpts(requestParameters: RentalAutoExtendRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Enable Auto Extend Rental
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalAutoExtendRaw(requestParameters: RentalAutoExtendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Enable Auto Extend Rental
     */
    rentalAutoExtend(requestParameters: RentalAutoExtendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalExtend without sending the request
     * @param {number} days 
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalExtendRequestOpts(requestParameters: RentalExtendRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Extend Rental
     * @param {number} days 
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalExtendRaw(requestParameters: RentalExtendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Extend Rental
     */
    rentalExtend(requestParameters: RentalExtendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalHistory without sending the request
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalHistoryRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * Retrieve a history of all your rental actions.
     * @summary Rental History
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalHistoryRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieve a history of all your rental actions.
     * Rental History
     */
    rentalHistory(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalInfo without sending the request
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalInfoRequestOpts(requestParameters: RentalInfoRequest): Promise<runtime.RequestOpts>;

    /**
     * Retrieve rental information
     * @summary Retrieve Rental Info
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalInfoRaw(requestParameters: RentalInfoRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieve rental information
     * Retrieve Rental Info
     */
    rentalInfo(requestParameters: RentalInfoRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalRefund without sending the request
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRefundRequestOpts(requestParameters: RentalRefundRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Refund Rental
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRefundRaw(requestParameters: RentalRefundRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Refund Rental
     */
    rentalRefund(requestParameters: RentalRefundRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalReset without sending the request
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalResetRequestOpts(requestParameters: RentalResetRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Reset Rental
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalResetRaw(requestParameters: RentalResetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Reset Rental
     */
    rentalReset(requestParameters: RentalResetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalRetrieve without sending the request
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * Retrieve a history of all your rental actions.
     * @summary Retrieve Active Rentals
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieve a history of all your rental actions.
     * Retrieve Active Rentals
     */
    rentalRetrieve(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalRetrieveAll without sending the request
     * @param {number} type Choose whether the rental is extendable or not with a 0 or 1
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveAllRequestOpts(requestParameters: RentalRetrieveAllRequest): Promise<runtime.RequestOpts>;

    /**
     * Retrieve available rental products. Each listing includes `is_refundable` (`0` or `1`), `refund_within` (hours after purchase a refund is allowed; `0` when not refundable), and `refund_min_days` (minimum duration that is eligible for a refund; `0` when there is no duration floor or the rental is never refundable). Refunds also require that no messages have been received.
     * @summary Retrieve Rental IDs
     * @param {number} type Choose whether the rental is extendable or not with a 0 or 1
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveAllRaw(requestParameters: RentalRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieve available rental products. Each listing includes `is_refundable` (`0` or `1`), `refund_within` (hours after purchase a refund is allowed; `0` when not refundable), and `refund_min_days` (minimum duration that is eligible for a refund; `0` when there is no duration floor or the rental is never refundable). Refunds also require that no messages have been received.
     * Retrieve Rental IDs
     */
    rentalRetrieveAll(requestParameters: RentalRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalRetrieveHistory without sending the request
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveHistoryRequestOpts(): Promise<runtime.RequestOpts>;

    /**
     * List every rental on your account that was not refunded, including expired ones. For the actions taken on your rentals (activations, extensions, refunds) use **Rental History** instead.  - `rental`: the rental ID from **Retrieve Rental IDs** - `rental_code`: use it with the other rental endpoints, such as **Retrieve Rental Messages** - `expiration_date`: Unix timestamp - `source`: the pool the number comes from - `state`: the US state of the number, or `Unknown`
     * @summary Retrieve your rentals
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveHistoryRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * List every rental on your account that was not refunded, including expired ones. For the actions taken on your rentals (activations, extensions, refunds) use **Rental History** instead.  - `rental`: the rental ID from **Retrieve Rental IDs** - `rental_code`: use it with the other rental endpoints, such as **Retrieve Rental Messages** - `expiration_date`: Unix timestamp - `source`: the pool the number comes from - `state`: the US state of the number, or `Unknown`
     * Retrieve your rentals
     */
    rentalRetrieveHistory(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalRetrieveMessages without sending the request
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveMessagesRequestOpts(requestParameters: RentalRetrieveMessagesRequest): Promise<runtime.RequestOpts>;

    /**
     * Successful answers are cached for 3 seconds per rental, so polling faster than that returns the same data.
     * @summary Retrieve Rental Messages
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveMessagesRaw(requestParameters: RentalRetrieveMessagesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Successful answers are cached for 3 seconds per rental, so polling faster than that returns the same data.
     * Retrieve Rental Messages
     */
    rentalRetrieveMessages(requestParameters: RentalRetrieveMessagesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalRetrievePricing without sending the request
     * @param {number} id The rental ID retrieved from &#x60;Retrieve Rental IDs&#x60;
     * @param {string} [service] Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrievePricingRequestOpts(requestParameters: RentalRetrievePricingRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Retrieve Rental Pricing
     * @param {number} id The rental ID retrieved from &#x60;Retrieve Rental IDs&#x60;
     * @param {string} [service] Service name or service ID which can be retrieved at the /service/retrieve_all endpoint
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrievePricingRaw(requestParameters: RentalRetrievePricingRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieve Rental Pricing
     */
    rentalRetrievePricing(requestParameters: RentalRetrievePricingRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalRetrieveServices without sending the request
     * @param {number} [rental] The rental ID retrieved from &#x60;Retrieve Rental IDs&#x60;
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveServicesRequestOpts(requestParameters: RentalRetrieveServicesRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Retrieve Rental Services
     * @param {number} [rental] The rental ID retrieved from &#x60;Retrieve Rental IDs&#x60;
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveServicesRaw(requestParameters: RentalRetrieveServicesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieve Rental Services
     */
    rentalRetrieveServices(requestParameters: RentalRetrieveServicesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalRetrieveStatus without sending the request
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveStatusRequestOpts(requestParameters: RentalRetrieveStatusRequest): Promise<runtime.RequestOpts>;

    /**
     * Successful answers are cached for 3 seconds per rental, so polling faster than that returns the same data.
     * @summary Retrieve Rental Status
     * @param {string} rentalCode The retrieved rental code from the &#x60;Order rental&#x60; endpoint.
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalRetrieveStatusRaw(requestParameters: RentalRetrieveStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Successful answers are cached for 3 seconds per rental, so polling faster than that returns the same data.
     * Retrieve Rental Status
     */
    rentalRetrieveStatus(requestParameters: RentalRetrieveStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalServicePrice without sending the request
     * @param {number} id The rental ID retrieved from &#x60;Retrieve Rental IDs&#x60;
     * @param {number} serviceId The service ID retrieved from &#x60;Retrieve Rental Services&#x60;
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalServicePriceRequestOpts(requestParameters: RentalServicePriceRequest): Promise<runtime.RequestOpts>;

    /**
     * Some rentals are bound to a single service. This returns the price of a rental for that service, with the custom pricing on your account applied.
     * @summary Retrieve rental service price
     * @param {number} id The rental ID retrieved from &#x60;Retrieve Rental IDs&#x60;
     * @param {number} serviceId The service ID retrieved from &#x60;Retrieve Rental Services&#x60;
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalServicePriceRaw(requestParameters: RentalServicePriceRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Some rentals are bound to a single service. This returns the price of a rental for that service, with the custom pricing on your account applied.
     * Retrieve rental service price
     */
    rentalServicePrice(requestParameters: RentalServicePriceRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

    /**
     * Creates request options for rentalStock without sending the request
     * @param {number} id The rental ID retrieved from &#x60;Retrieve Rental IDs&#x60;
     * @param {number} days 
     * @param {number} [serviceId] 
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalStockRequestOpts(requestParameters: RentalStockRequest): Promise<runtime.RequestOpts>;

    /**
     * 
     * @summary Retrieve Rental Stock
     * @param {number} id The rental ID retrieved from &#x60;Retrieve Rental IDs&#x60;
     * @param {number} days 
     * @param {number} [serviceId] 
     * @param {*} [options] Override http request option.
     * @throws {RequiredError}
     * @memberof RentalApiInterface
     */
    rentalStockRaw(requestParameters: RentalStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>>;

    /**
     * Retrieve Rental Stock
     */
    rentalStock(requestParameters: RentalStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any>;

}

/**
 * 
 */
export class RentalApi extends runtime.BaseAPI implements RentalApiInterface {

    /**
     * Creates request options for purchaseRental without sending the request
     */
    async purchaseRentalRequestOpts(requestParameters: PurchaseRentalRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['id'] == null) {
            throw new runtime.RequiredError(
                'id',
                'Required parameter "id" was null or undefined when calling purchaseRental().'
            );
        }

        if (requestParameters['days'] == null) {
            throw new runtime.RequiredError(
                'days',
                'Required parameter "days" was null or undefined when calling purchaseRental().'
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

        if (requestParameters['id'] != null) {
            formParams.append('id', requestParameters['id'] as any);
        }

        if (requestParameters['days'] != null) {
            formParams.append('days', requestParameters['days'] as any);
        }

        if (requestParameters['serviceId'] != null) {
            formParams.append('service_id', requestParameters['serviceId'] as any);
        }

        if (requestParameters['createToken'] != null) {
            formParams.append('create_token', requestParameters['createToken'] as any);
        }

        if (requestParameters['city'] != null) {
            formParams.append('city', requestParameters['city'] as any);
        }

        if (requestParameters['state'] != null) {
            formParams.append('state', requestParameters['state'] as any);
        }

        if (requestParameters['zipcode'] != null) {
            formParams.append('zipcode', requestParameters['zipcode'] as any);
        }


        let urlPath = `/purchase/rental`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Order Rental
     */
    async purchaseRentalRaw(requestParameters: PurchaseRentalRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.purchaseRentalRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Order Rental
     */
    async purchaseRental(requestParameters: PurchaseRentalRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.purchaseRentalRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalAutoExtend without sending the request
     */
    async rentalAutoExtendRequestOpts(requestParameters: RentalAutoExtendRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['rentalCode'] == null) {
            throw new runtime.RequiredError(
                'rentalCode',
                'Required parameter "rentalCode" was null or undefined when calling rentalAutoExtend().'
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

        if (requestParameters['rentalCode'] != null) {
            formParams.append('rental_code', requestParameters['rentalCode'] as any);
        }


        let urlPath = `/rental/auto_extend`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Enable Auto Extend Rental
     */
    async rentalAutoExtendRaw(requestParameters: RentalAutoExtendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalAutoExtendRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Enable Auto Extend Rental
     */
    async rentalAutoExtend(requestParameters: RentalAutoExtendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalAutoExtendRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalExtend without sending the request
     */
    async rentalExtendRequestOpts(requestParameters: RentalExtendRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['days'] == null) {
            throw new runtime.RequiredError(
                'days',
                'Required parameter "days" was null or undefined when calling rentalExtend().'
            );
        }

        if (requestParameters['rentalCode'] == null) {
            throw new runtime.RequiredError(
                'rentalCode',
                'Required parameter "rentalCode" was null or undefined when calling rentalExtend().'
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

        if (requestParameters['days'] != null) {
            formParams.append('days', requestParameters['days'] as any);
        }

        if (requestParameters['rentalCode'] != null) {
            formParams.append('rental_code', requestParameters['rentalCode'] as any);
        }


        let urlPath = `/rental/extend`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Extend Rental
     */
    async rentalExtendRaw(requestParameters: RentalExtendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalExtendRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Extend Rental
     */
    async rentalExtend(requestParameters: RentalExtendRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalExtendRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalHistory without sending the request
     */
    async rentalHistoryRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/rental/history`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * Retrieve a history of all your rental actions.
     * Rental History
     */
    async rentalHistoryRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalHistoryRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieve a history of all your rental actions.
     * Rental History
     */
    async rentalHistory(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalHistoryRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalInfo without sending the request
     */
    async rentalInfoRequestOpts(requestParameters: RentalInfoRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['rentalCode'] == null) {
            throw new runtime.RequiredError(
                'rentalCode',
                'Required parameter "rentalCode" was null or undefined when calling rentalInfo().'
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

        if (requestParameters['rentalCode'] != null) {
            formParams.append('rental_code', requestParameters['rentalCode'] as any);
        }


        let urlPath = `/rental/info`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Retrieve rental information
     * Retrieve Rental Info
     */
    async rentalInfoRaw(requestParameters: RentalInfoRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalInfoRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieve rental information
     * Retrieve Rental Info
     */
    async rentalInfo(requestParameters: RentalInfoRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalInfoRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalRefund without sending the request
     */
    async rentalRefundRequestOpts(requestParameters: RentalRefundRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['rentalCode'] == null) {
            throw new runtime.RequiredError(
                'rentalCode',
                'Required parameter "rentalCode" was null or undefined when calling rentalRefund().'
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

        if (requestParameters['rentalCode'] != null) {
            formParams.append('rental_code', requestParameters['rentalCode'] as any);
        }


        let urlPath = `/rental/refund`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Refund Rental
     */
    async rentalRefundRaw(requestParameters: RentalRefundRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalRefundRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Refund Rental
     */
    async rentalRefund(requestParameters: RentalRefundRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalRefundRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalReset without sending the request
     */
    async rentalResetRequestOpts(requestParameters: RentalResetRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['rentalCode'] == null) {
            throw new runtime.RequiredError(
                'rentalCode',
                'Required parameter "rentalCode" was null or undefined when calling rentalReset().'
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

        if (requestParameters['rentalCode'] != null) {
            formParams.append('rental_code', requestParameters['rentalCode'] as any);
        }


        let urlPath = `/rental/reset`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Reset Rental
     */
    async rentalResetRaw(requestParameters: RentalResetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalResetRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Reset Rental
     */
    async rentalReset(requestParameters: RentalResetRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalResetRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalRetrieve without sending the request
     */
    async rentalRetrieveRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/rental/retrieve`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * Retrieve a history of all your rental actions.
     * Retrieve Active Rentals
     */
    async rentalRetrieveRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalRetrieveRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieve a history of all your rental actions.
     * Retrieve Active Rentals
     */
    async rentalRetrieve(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalRetrieveRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalRetrieveAll without sending the request
     */
    async rentalRetrieveAllRequestOpts(requestParameters: RentalRetrieveAllRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['type'] == null) {
            throw new runtime.RequiredError(
                'type',
                'Required parameter "type" was null or undefined when calling rentalRetrieveAll().'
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

        if (requestParameters['type'] != null) {
            formParams.append('type', requestParameters['type'] as any);
        }


        let urlPath = `/rental/retrieve_all`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Retrieve available rental products. Each listing includes `is_refundable` (`0` or `1`), `refund_within` (hours after purchase a refund is allowed; `0` when not refundable), and `refund_min_days` (minimum duration that is eligible for a refund; `0` when there is no duration floor or the rental is never refundable). Refunds also require that no messages have been received.
     * Retrieve Rental IDs
     */
    async rentalRetrieveAllRaw(requestParameters: RentalRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalRetrieveAllRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieve available rental products. Each listing includes `is_refundable` (`0` or `1`), `refund_within` (hours after purchase a refund is allowed; `0` when not refundable), and `refund_min_days` (minimum duration that is eligible for a refund; `0` when there is no duration floor or the rental is never refundable). Refunds also require that no messages have been received.
     * Retrieve Rental IDs
     */
    async rentalRetrieveAll(requestParameters: RentalRetrieveAllRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalRetrieveAllRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalRetrieveHistory without sending the request
     */
    async rentalRetrieveHistoryRequestOpts(): Promise<runtime.RequestOpts> {
        const queryParameters: any = {};

        const headerParameters: runtime.HTTPHeaders = {};

        if (this.configuration && this.configuration.accessToken) {
            const token = this.configuration.accessToken;
            const tokenString = await token("bearerAuth", []);

            if (tokenString) {
                headerParameters["Authorization"] = `Bearer ${tokenString}`;
            }
        }

        let urlPath = `/rental/retrieve_history`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
        };
    }

    /**
     * List every rental on your account that was not refunded, including expired ones. For the actions taken on your rentals (activations, extensions, refunds) use **Rental History** instead.  - `rental`: the rental ID from **Retrieve Rental IDs** - `rental_code`: use it with the other rental endpoints, such as **Retrieve Rental Messages** - `expiration_date`: Unix timestamp - `source`: the pool the number comes from - `state`: the US state of the number, or `Unknown`
     * Retrieve your rentals
     */
    async rentalRetrieveHistoryRaw(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalRetrieveHistoryRequestOpts();
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * List every rental on your account that was not refunded, including expired ones. For the actions taken on your rentals (activations, extensions, refunds) use **Rental History** instead.  - `rental`: the rental ID from **Retrieve Rental IDs** - `rental_code`: use it with the other rental endpoints, such as **Retrieve Rental Messages** - `expiration_date`: Unix timestamp - `source`: the pool the number comes from - `state`: the US state of the number, or `Unknown`
     * Retrieve your rentals
     */
    async rentalRetrieveHistory(initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalRetrieveHistoryRaw(initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalRetrieveMessages without sending the request
     */
    async rentalRetrieveMessagesRequestOpts(requestParameters: RentalRetrieveMessagesRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['rentalCode'] == null) {
            throw new runtime.RequiredError(
                'rentalCode',
                'Required parameter "rentalCode" was null or undefined when calling rentalRetrieveMessages().'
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

        if (requestParameters['rentalCode'] != null) {
            formParams.append('rental_code', requestParameters['rentalCode'] as any);
        }


        let urlPath = `/rental/retrieve_messages`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Successful answers are cached for 3 seconds per rental, so polling faster than that returns the same data.
     * Retrieve Rental Messages
     */
    async rentalRetrieveMessagesRaw(requestParameters: RentalRetrieveMessagesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalRetrieveMessagesRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Successful answers are cached for 3 seconds per rental, so polling faster than that returns the same data.
     * Retrieve Rental Messages
     */
    async rentalRetrieveMessages(requestParameters: RentalRetrieveMessagesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalRetrieveMessagesRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalRetrievePricing without sending the request
     */
    async rentalRetrievePricingRequestOpts(requestParameters: RentalRetrievePricingRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['id'] == null) {
            throw new runtime.RequiredError(
                'id',
                'Required parameter "id" was null or undefined when calling rentalRetrievePricing().'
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

        if (requestParameters['id'] != null) {
            formParams.append('id', requestParameters['id'] as any);
        }

        if (requestParameters['service'] != null) {
            formParams.append('service', requestParameters['service'] as any);
        }


        let urlPath = `/rental/retrieve_pricing`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Retrieve Rental Pricing
     */
    async rentalRetrievePricingRaw(requestParameters: RentalRetrievePricingRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalRetrievePricingRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieve Rental Pricing
     */
    async rentalRetrievePricing(requestParameters: RentalRetrievePricingRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalRetrievePricingRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalRetrieveServices without sending the request
     */
    async rentalRetrieveServicesRequestOpts(requestParameters: RentalRetrieveServicesRequest): Promise<runtime.RequestOpts> {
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

        if (requestParameters['rental'] != null) {
            formParams.append('rental', requestParameters['rental'] as any);
        }


        let urlPath = `/rental/retrieve_services`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Retrieve Rental Services
     */
    async rentalRetrieveServicesRaw(requestParameters: RentalRetrieveServicesRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalRetrieveServicesRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieve Rental Services
     */
    async rentalRetrieveServices(requestParameters: RentalRetrieveServicesRequest = {}, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalRetrieveServicesRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalRetrieveStatus without sending the request
     */
    async rentalRetrieveStatusRequestOpts(requestParameters: RentalRetrieveStatusRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['rentalCode'] == null) {
            throw new runtime.RequiredError(
                'rentalCode',
                'Required parameter "rentalCode" was null or undefined when calling rentalRetrieveStatus().'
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

        if (requestParameters['rentalCode'] != null) {
            formParams.append('rental_code', requestParameters['rentalCode'] as any);
        }


        let urlPath = `/rental/retrieve_status`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Successful answers are cached for 3 seconds per rental, so polling faster than that returns the same data.
     * Retrieve Rental Status
     */
    async rentalRetrieveStatusRaw(requestParameters: RentalRetrieveStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalRetrieveStatusRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Successful answers are cached for 3 seconds per rental, so polling faster than that returns the same data.
     * Retrieve Rental Status
     */
    async rentalRetrieveStatus(requestParameters: RentalRetrieveStatusRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalRetrieveStatusRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalServicePrice without sending the request
     */
    async rentalServicePriceRequestOpts(requestParameters: RentalServicePriceRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['id'] == null) {
            throw new runtime.RequiredError(
                'id',
                'Required parameter "id" was null or undefined when calling rentalServicePrice().'
            );
        }

        if (requestParameters['serviceId'] == null) {
            throw new runtime.RequiredError(
                'serviceId',
                'Required parameter "serviceId" was null or undefined when calling rentalServicePrice().'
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

        if (requestParameters['id'] != null) {
            formParams.append('id', requestParameters['id'] as any);
        }

        if (requestParameters['serviceId'] != null) {
            formParams.append('service_id', requestParameters['serviceId'] as any);
        }


        let urlPath = `/rental/service_price`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Some rentals are bound to a single service. This returns the price of a rental for that service, with the custom pricing on your account applied.
     * Retrieve rental service price
     */
    async rentalServicePriceRaw(requestParameters: RentalServicePriceRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalServicePriceRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Some rentals are bound to a single service. This returns the price of a rental for that service, with the custom pricing on your account applied.
     * Retrieve rental service price
     */
    async rentalServicePrice(requestParameters: RentalServicePriceRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalServicePriceRaw(requestParameters, initOverrides);
        return await response.value();
    }

    /**
     * Creates request options for rentalStock without sending the request
     */
    async rentalStockRequestOpts(requestParameters: RentalStockRequest): Promise<runtime.RequestOpts> {
        if (requestParameters['id'] == null) {
            throw new runtime.RequiredError(
                'id',
                'Required parameter "id" was null or undefined when calling rentalStock().'
            );
        }

        if (requestParameters['days'] == null) {
            throw new runtime.RequiredError(
                'days',
                'Required parameter "days" was null or undefined when calling rentalStock().'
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

        if (requestParameters['id'] != null) {
            formParams.append('id', requestParameters['id'] as any);
        }

        if (requestParameters['days'] != null) {
            formParams.append('days', requestParameters['days'] as any);
        }

        if (requestParameters['serviceId'] != null) {
            formParams.append('service_id', requestParameters['serviceId'] as any);
        }


        let urlPath = `/rental/stock`;

        return {
            path: urlPath,
            method: 'POST',
            headers: headerParameters,
            query: queryParameters,
            body: formParams,
        };
    }

    /**
     * Retrieve Rental Stock
     */
    async rentalStockRaw(requestParameters: RentalStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<runtime.ApiResponse<any>> {
        const requestOptions = await this.rentalStockRequestOpts(requestParameters);
        const response = await this.request(requestOptions, initOverrides);

        if (this.isJsonMime(response.headers.get('content-type'))) {
            return new runtime.JSONApiResponse<any>(response);
        } else {
            return new runtime.TextApiResponse(response) as any;
        }
    }

    /**
     * Retrieve Rental Stock
     */
    async rentalStock(requestParameters: RentalStockRequest, initOverrides?: RequestInit | runtime.InitOverrideFunction): Promise<any> {
        const response = await this.rentalStockRaw(requestParameters, initOverrides);
        return await response.value();
    }

}
