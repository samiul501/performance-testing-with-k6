import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// STRESS TEST CONFIGURATION
export const options = {
    stages: [
        { duration: '30s', target: 20 },   // Ramp up to 20 users
        { duration: '30s', target: 50 },   // Ramp up to 50 users
        { duration: '30s', target: 100 },  // Ramp up to 100 users
        { duration: '30s', target: 150 },  // Ramp up to 150 users
        { duration: '30s', target: 200 },  // Ramp up to 200 users
        { duration: '30s', target: 0 },    // Ramp down to 0 users
    ],

    thresholds: {
        http_req_duration: ['p(95)<5000'],
        http_req_failed: ['rate<0.10'],
        checks: ['rate>0.90'],
    },
};

export default function () {

    let res;

    // Homepage
    res = http.get('https://www.shohoz.com/');
    check(res, {
        'Homepage status is 200': (r) => r.status === 200,
        'Homepage response < 5s': (r) => r.timings.duration < 5000,
    });

    sleep(1);

    // Bus Tickets
    res = http.get('https://www.shohoz.com/bus-tickets');
    check(res, {
        'Bus page status is 200': (r) => r.status === 200,
        'Bus response < 5s': (r) => r.timings.duration < 5000,
    });

    sleep(1);

    // Launch Tickets
    res = http.get('https://www.shohoz.com/launch-tickets');
    check(res, {
        'Launch page status is 200': (r) => r.status === 200,
        'Launch response < 5s': (r) => r.timings.duration < 5000,
    });

    sleep(1);

    // Events
    res = http.get('https://www.shohoz.com/events');
    check(res, {
        'Events page status is 200': (r) => r.status === 200,
        'Events response < 5s': (r) => r.timings.duration < 5000,
    });

    sleep(1);
}

// HTML REPORT GENERATION
export function handleSummary(data) {
    return {
        "shohoz-stress-test-report.html": htmlReport(data),
    };
}