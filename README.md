# 🚀 Performance Testing with k6

## 📌 Project Overview

This repository contains my hands-on learning journey and practical implementation of Performance Testing using k6.

The primary goal of this project is to gain real-world experience in designing, executing, and analyzing different types of performance tests while following industry-standard testing practices.

Throughout this project, I explored how modern web applications behave under varying levels of user traffic and learned how to measure, analyze, and report performance metrics effectively.

---

## 🎯 Objectives

The objectives of this project are:

- Learn k6 installation and configuration
- Write reusable performance testing scripts
- Generate professional HTML reports
- Understand performance testing concepts
- Analyze response time metrics
- Simulate realistic user behavior
- Execute Load Testing scenarios
- Execute Stress Testing scenarios
- Perform User Journey Testing
- Practice performance reporting and documentation

---

## 🛠 Tools & Technologies

| Tool | Purpose |
|--------|----------|
| k6 | Performance Testing |
| JavaScript | Test Script Development |
| VS Code | Development Environment |
| Git & GitHub | Version Control |
| k6-reporter | HTML Report Generation |

---

# 📂 Project Structure

```text
shohoz
├── docs
│   └── k6-installation-guide.pdf
│
├── reports
│   ├── homepage-report.html
│   ├── bus-tickets-report.html
│   ├── user-journey-report.html
│   ├── load-test-report.html
│   └── stress-test-report.html
│
├── results
│   └── result.json
│
└── scripts
    ├── shohoz-homepage-test.js
    ├── shohoz-bus-tickets-test.js
    ├── shohoz-user-journey-test.js
    ├── shohoz-load-test.js
    └── shohoz-stress-test.js
```

---

# 🧪 Test Scenarios Implemented

## 1️⃣ Homepage Performance Test

### Objective

Measure homepage responsiveness and stability under concurrent user load.

### Test Target

```text
https://www.shohoz.com/
```

### Validation

- Status Code Validation
- Response Time Validation
- Threshold Validation

---

## 2️⃣ Bus Tickets Page Performance Test

### Objective

Evaluate the performance of a core business page under load.

### Test Target

```text
https://www.shohoz.com/bus-tickets
```

### Validation

- Response Time
- Request Success Rate
- Stability Verification

---

## 3️⃣ User Journey Test

### Objective

Simulate realistic user navigation behavior.

### Scenario

```text
Homepage
↓
Bus Tickets
↓
Launch Tickets
↓
Events
```

### Purpose

Measure end-to-end browsing performance instead of testing individual pages in isolation.

---

## 4️⃣ Load Testing

### Objective

Analyze system behavior under gradually increasing traffic.

### Load Pattern

```text
10 Users
↓
20 Users
↓
50 Users
```

### Focus Areas

- Response Time
- Throughput
- Request Success Rate
- System Stability

---

## 5️⃣ Stress Testing

### Objective

Identify performance degradation and determine application limits.

### Stress Pattern

```text
20 Users
↓
50 Users
↓
100 Users
↓
150 Users
↓
200 Users
```

### Focus Areas

- Performance Bottlenecks
- Response Time Growth
- Error Rate
- Threshold Breaches
- System Breaking Point

---

# 📊 Performance Metrics Analyzed

The following performance metrics were analyzed during testing:

- Average Response Time
- Minimum Response Time
- Maximum Response Time
- Median Response Time
- p90 Response Time
- p95 Response Time
- Request Rate
- Failed Requests
- Check Success Rate
- Iteration Duration
- Threshold Validation

---

# 📈 HTML Reporting

Professional HTML reports were generated using k6-reporter.

The reports provide:

- Response Time Analysis
- Request Statistics
- Pass/Fail Validation Results
- Threshold Results
- Performance Trends
- Error Metrics

Report Location:

```text
shohoz/reports
```

---

# 🎓 Key Learning Outcomes

Through this project I learned:

✅ k6 Installation and Setup

✅ Writing Performance Test Scripts

✅ HTML Report Generation

✅ Response Time Analysis

✅ Threshold Configuration

✅ Homepage Performance Testing

✅ Business Page Performance Testing

✅ User Journey Testing

✅ Load Testing

✅ Stress Testing

✅ Performance Metrics Interpretation

✅ Performance Test Documentation

✅ GitHub Project Organization

---

# ⚠️ Disclaimer

This project was created solely for educational and learning purposes.

All testing activities were conducted using controlled and low-impact traffic. Publicly accessible pages were tested responsibly without attempting to disrupt, overload, or negatively affect production services.

---

# 👨‍💻 Author

**Samiul Islam**

Software Quality Assurance (SQA) Enthusiast

Learning Areas:

- Software Testing
- Performance Testing
- API Testing
- Test Automation
- Quality Engineering

---

⭐ If you find this repository useful, feel free to explore the scripts, reports, and documentation.