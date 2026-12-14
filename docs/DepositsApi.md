# DepositsApi

All URIs are relative to *https://api.smspool.net*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**requestAddress**](DepositsApi.md#requestaddress) | **POST** /request/address | Deposit address |
| [**requestPaymentMethods**](DepositsApi.md#requestpaymentmethods) | **GET** /request/payment_methods | Deposit methods |



## requestAddress

> any requestAddress(method)

Deposit address

Returns your deposit address for a cryptocurrency, and creates it on the first call. What you send to the address is added to your balance once the payment confirms, less the method\&#39;s fee.  You have one address per method. Later calls return the same address, so you can store it and reuse it for every deposit. An address can be replaced, for example by you on the [deposit page](https://www.smspool.net/balance/deposit); the address it replaced still credits your balance.  Send only the method\&#39;s coin, on the method\&#39;s network. Any other coin or network sent to the address is permanently lost.  An extra API key needs Full access for this endpoint. A Read only or Orders key is refused with &#x60;API_KEY_SCOPE&#x60;.  ### Response  - &#x60;success&#x60;: &#x60;1&#x60; when an address is returned. - &#x60;address&#x60;: the address to send to. - &#x60;minimum_deposit&#x60;: the smallest deposit in USD; &#x60;0&#x60; means there is none. A smaller payment is not credited. - &#x60;minimum_coin&#x60;, &#x60;minimum_ticker&#x60; and &#x60;minimum_label&#x60;: on some methods only. The minimum in the coin (&#x60;null&#x60; while the exchange rate is unknown), the coin\&#39;s ticker, and the minimum as text. On these methods a smaller payment waits at the payment processor until you send the rest. - &#x60;fee_percent&#x60; and &#x60;fee_fixed&#x60;: the fee taken from each deposit, as a percentage of the amount plus a fixed amount in USD. - &#x60;fee_label&#x60;: the fee as text; empty when there is no fee. - &#x60;fee_live&#x60;: &#x60;true&#x60; when &#x60;fee_fixed&#x60; is an estimate of the network\&#39;s current cost. The fee is then worked out again when your payment is credited and can be a little higher or lower.  ### When there is no address  These all answer with HTTP 200, so check for &#x60;address&#x60;:  - A method that is paid through a hosted checkout page has no address. The response has no &#x60;success&#x60; or &#x60;address&#x60;; it has a field named &#x60;create_..._form&#x60; set to &#x60;1&#x60;, and the fee fields. Deposit with such a method on the website. - &#x60;success: 0&#x60; with &#x60;Invalid payment method&#x60;: &#x60;method&#x60; is not the name of an active deposit method. - &#x60;success: 0&#x60; with &#x60;Failed to generate your address, please try again later!&#x60;: the payment processor did not issue an address. Try again later, or use another method.

### Example

```ts
import {
  Configuration,
  DepositsApi,
} from '@smspool/sdk';
import type { RequestAddressRequest } from '@smspool/sdk';

async function example() {
  console.log("🚀 Testing @smspool/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new DepositsApi(config);

  const body = {
    // string | The deposit method: a `name` from `/request/payment_methods`, such as `BTC` or `USDT.TRON`
    method: method_example,
  } satisfies RequestAddressRequest;

  try {
    const data = await api.requestAddress(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **method** | `string` | The deposit method: a &#x60;name&#x60; from &#x60;/request/payment_methods&#x60;, such as &#x60;BTC&#x60; or &#x60;USDT.TRON&#x60; | [Defaults to `undefined`] |

### Return type

**any**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/x-www-form-urlencoded`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Error |  -  |
| **401** | Malformed API key |  -  |
| **403** | Unknown or revoked API key |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## requestPaymentMethods

> any requestPaymentMethods()

Deposit methods

Lists the cryptocurrencies you can deposit with, one entry per coin and network. It needs no API key.  Pass an entry\&#39;s &#x60;name&#x60; as &#x60;method&#x60; to &#x60;/request/address&#x60; to get your deposit address for it.  ### Response  A JSON array. Each entry has:  - &#x60;name&#x60;: the method\&#39;s identifier. A coin that runs on several networks has one entry per network, named &#x60;COIN.NETWORK&#x60; (&#x60;USDT.TRON&#x60;). - &#x60;display_name&#x60;: the name shown on the website. - &#x60;category_name&#x60;: the group the method is listed under. - &#x60;minimum_deposit&#x60;: the smallest deposit in USD; &#x60;0&#x60; means there is none. - &#x60;fee_percent&#x60; and &#x60;fee_fixed&#x60;: the fee taken from a deposit, as a percentage of the amount plus a fixed amount in USD.  The other fields are for internal use and can change without notice.  For some methods the minimum and the fixed fee follow the network\&#39;s current cost. &#x60;/request/address&#x60; returns the figures that apply at that moment, so use those when they differ from this list.

### Example

```ts
import {
  Configuration,
  DepositsApi,
} from '@smspool/sdk';
import type { RequestPaymentMethodsRequest } from '@smspool/sdk';

async function example() {
  console.log("🚀 Testing @smspool/sdk SDK...");
  const api = new DepositsApi();

  try {
    const data = await api.requestPaymentMethods();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

