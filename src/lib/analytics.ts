type EventData = Record<string, string | number | boolean>;
type UmamiWindow = Window & { umami?: { track: (event: string, data?: EventData) => void } };

/** No-ops when Umami isn't loaded (dev, ad blockers, Do Not Track). */
export function track(event: string, data?: EventData) {
    (window as UmamiWindow).umami?.track(event, data);
}