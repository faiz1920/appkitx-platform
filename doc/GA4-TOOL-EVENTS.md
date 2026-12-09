# GA4 tool events and internal traffic

Measurement ID: `G-YF9V8GSC89`

Consent key: `appkitx.consent`

Implementation: `src/lib/analytics-events.ts`, `src/layouts/ToolLayout.astro`

## Event contract

| Event                | Trigger                                                                                            | Frequency                    |
| -------------------- | -------------------------------------------------------------------------------------------------- | ---------------------------- |
| `tool_view`          | A registered tool page is viewed with consent granted, or the visitor accepts consent on that page | Once per document            |
| `tool_start`         | First meaningful input, option change, or submit inside the tool                                   | Once per document            |
| `tool_complete`      | A distinct successful result produced by a user operation                                          | Once per operation           |
| `result_copy`        | A clipboard write resolves successfully                                                            | Once per successful copy     |
| `result_download`    | A QR PNG or SVG download is initiated successfully                                                 | Once per successful download |
| `related_tool_click` | A related-tool card links to another registered AppKitX tool                                       | Once per click               |

If consent is denied when the page loads, `tool_view` is emitted once when the
visitor accepts through the existing banner. It is never emitted before
consent and never twice for the same document.

For tools that calculate live, a settled reactive burst counts as one
completion; each later distinct edit counts as a new completion. Discrete
submits, generations and action buttons each count once per successful
operation.

## Parameters

| Parameter            | Events                                         | Values                                                                    |
| -------------------- | ---------------------------------------------- | ------------------------------------------------------------------------- |
| `tool_slug`          | All six                                        | Registered slug, e.g. `age-calculator`                                    |
| `tool_category`      | All six                                        | `calculators`, `converters`, `developer-tools`, `date-time`, `text-tools` |
| `locale`             | All six                                        | `en`, `es`                                                                |
| `interaction_method` | `tool_start`, `result_copy`, `result_download` | `input`, `change`, `submit`, `action`, `clipboard`, `png`, `svg`          |
| `destination_tool`   | `related_tool_click`                           | Registered destination slug                                               |

No user-entered text, calculation input/output, clipboard content, generated
secret, email address, name, token, hash, full URL, query string or other
personal data is accepted by the event utility. Values are validated against
lowercase slug patterns before sending; invalid payloads are dropped.

## Consent behaviour

The existing Consent Mode v2 implementation is unchanged. Analytics storage
still defaults to denied, and the consent banner still owns the persisted
choice. The event utility only reads the existing `appkitx.consent` value at
send time:

- missing, denied or unreadable storage → event is dropped, not queued
- granted → event is sent through the existing `gtag` function
- rejection/revocation → subsequent events are dropped immediately
- accepting on the page → `tool_view` is emitted once, after the existing
  consent handler has stored the choice
- the presence of `window.gtag` is never treated as proof of consent

No second GA4 initialisation, cookie, storage key, or `page_view` call was
added.

## Internal traffic filter — manual administration only

The GA4 property has an **Internal Traffic** data filter:

- Filter type: Internal Traffic
- Operation: Exclude
- Current state: **Testing**
- Effect: not excluding traffic

The repository does not contain office, home, VPN, or personal IP addresses,
and none should be added to frontend code. Internal traffic cannot currently
be identified reliably from the repository alone. The following information
is required from the GA4 account administrator:

1. The authoritative IPv4 and IPv6 egress addresses for the office, home and
   VPN networks used for testing.
2. Whether those addresses are static or dynamic (dynamic addresses make an
   IP-based filter unreliable).
3. Who is authorised to change the GA4 data filter.
4. Approval to activate the filter after validation.

### Verification procedure before activation

1. In GA4, open **Admin → Data collection and modification → Data filters**.
2. Open the **Internal Traffic** filter and review the defined IP rules. Do not
   activate it yet.
3. From a known internal network, open the site with analytics consent granted
   and use one tool.
4. In **Admin → DebugView** (or Realtime), confirm the internal session is
   visible and, where configured, carries the internal `traffic_type` value.
5. From an external network, repeat the same interaction and confirm it does
   not match the internal definition.
6. Keep the filter in **Testing** until both checks pass and the IP list has
   been reviewed by the administrator.
7. Only the administrator may change the filter to **Active**. Monitor the next
   24–48 hours for loss of legitimate traffic and record the activation date,
   IP list and reviewer.

Do not activate the filter from this repository, from a deployment, or from an
agent session.

## Manual production verification

After deployment, with consent granted:

1. Open GA4 **Realtime** and a tool page in the same browser.
2. Confirm `tool_view` appears with the correct `tool_slug`,
   `tool_category` and `locale`.
3. Enter a value, submit, copy a result, and use a related-tool card.
4. Confirm `tool_start`, `tool_complete`, `result_copy` and
   `related_tool_click` appear with the expected parameters.
5. Open the QR generator and download a PNG; confirm `result_download` with
   `interaction_method=png`.
6. Reject analytics consent from the footer, repeat one interaction, and
   confirm no new event appears.

GA4 Realtime can take a short delay to display events; DebugView is preferable
when it is available. No custom dimensions need to be registered for this
schema.
