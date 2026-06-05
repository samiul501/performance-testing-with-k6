import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
    stages: [
        { duration: '30s', target: 10 }, // Ramp up to 10 users
        { duration: '30s', target: 20 }, // Ramp up to 20 users
        { duration: '30s', target: 50 }, // Ramp up to 50 users
        { duration: '30s', target: 0 },  // Ramp down to 0 users
    ],

    thresholds: {
        http_req_duration: ['p(95)<3000'],
        http_req_failed: ['rate<0.05'],
        checks: ['rate>0.95'],
    },
};

export default function () {

    let res;

    // Homepage
    res = http.get('https://www.shohoz.com/');
    check(res, {
        'Homepage status is 200': (r) => r.status === 200,
    });

    sleep(1);

    // Bus Tickets
    res = http.get('https://www.shohoz.com/bus-tickets');
    check(res, {
        'Bus page status is 200': (r) => r.status === 200,
    });

    sleep(1);

    // Launch Tickets
    res = http.get('https://www.shohoz.com/launch-tickets');
    check(res, {
        'Launch page status is 200': (r) => r.status === 200,
    });

    sleep(1);

    // Events
    res = http.get('https://www.shohoz.com/events');
    check(res, {
        'Events page status is 200': (r) => r.status === 200,
    });

    sleep(1);
}

// Generate HTML Report
export function handleSummary(data) {
    return {
        "shohoz-load-test-report.html": htmlReport(data),
    };
}