import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
    vus: 5,
    duration: '20s',

    thresholds: {
        http_req_duration: ['p(95)<2000'],
        http_req_failed: ['rate<0.01'],
        checks: ['rate>0.95'],
    },
};

export default function () {

    let res;

    // Homepage
    res = http.get('https://www.shohoz.com/');
    check(res, { 'Homepage status 200': (r) => r.status === 200 });
    sleep(1);

    // Bus Tickets
    res = http.get('https://www.shohoz.com/bus-tickets');
    check(res, { 'Bus page status 200': (r) => r.status === 200 });
    sleep(1);

    // Launch Tickets
    res = http.get('https://www.shohoz.com/launch-tickets');
    check(res, { 'Launch page status 200': (r) => r.status === 200 });
    sleep(1);

    // Events
    res = http.get('https://www.shohoz.com/events');
    check(res, { 'Events page status 200': (r) => r.status === 200 });
    sleep(1);
}

export function handleSummary(data) {
    return {
        "user-journey-report.html": htmlReport(data),
    };
}