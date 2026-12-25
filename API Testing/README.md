# Assignment 04: API Testing

The project demonstrates functional API testing using **Postman** and basic load testing using **Apache JMeter**, with [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as the target REST API.

## Project Objectives

- Understand REST API testing and HTTP methods.
- Validate API responses, status codes, response structures, and data.
- Automate API test cases using Postman scripts.
- Perform basic load testing using Apache JMeter.
- Analyze response times, throughput, and error rates.
- Document and present testing results.

## Tools & Technologies

| Tool | Purpose |
|---|---|
| Postman | API functional testing and test automation |
| Apache JMeter 5.6.3 | Performance and load testing |
| Java 21 | Runtime environment for JMeter |
| JSONPlaceholder | Public REST API used for testing |

## Repository Structure

```text
API-Testing-Assignment-4/
│
├── JSONPlaceholder API Testing.postman_collection.json
│
├── JSONPlaceholder_Load_Test.jmx
│
├── JSONPlaceholder_Summary_Report.csv
│
├── Aggregate_Report_SS.png
├── Summary_Report_SS.png
├── Thread_Group_SS.png
├── View_Results_Tree_SS.png
│
├── Introduction to API Testing with Postman Certificate.pdf
├── API Testing and Basic Overview of JMETER Certificate.pdf
│
└── README.md
```

## Part 1 – Functional API Testing with Postman

### API Under Test

**Base URL:** `https://jsonplaceholder.typicode.com`

JSONPlaceholder is a free, public fake REST API intended for testing and prototyping.

### API Operations Tested

| Test Case | HTTP Method | Endpoint | Expected Result |
|---|---|---|---|
| Retrieve all posts | GET | `/posts` | 200 OK |
| Retrieve a single post | GET | `/posts/1` | 200 OK |
| Create a post | POST | `/posts` | 201 Created |
| Update a post | PUT | `/posts/1` | 200 OK |
| Delete a post | DELETE | `/posts/1` | 200 OK |
| Retrieve a non-existent post | GET | `/posts/9999` | 404 Not Found |

### Automated Test Validation

Postman test scripts were used to validate:

- HTTP response status codes.
- Response times.
- Valid JSON responses.
- Expected response data types and structures.
- Required properties and fields.
- Expected resource IDs and values.
- Empty or non-existent resource responses where applicable.

### How to Run the Postman Tests

**Prerequisites:**
- Install [Postman](https://www.postman.com/downloads/).
- Ensure an internet connection is available.

**Execution steps:**

1. Open Postman.
2. Import `JSONPlaceholder API Testing.postman_collection.json`.
3. Open the imported collection.
4. Verify that the collection variable `baseUrl` is set to:

   `https://jsonplaceholder.typicode.com`

5. Select the collection and open **Run** (Collection Runner).
6. Ensure all required requests are selected.
7. Start the collection run.
8. Review the execution results, including passed and failed tests.

The collection includes automated assertions for validating API responses.

**Important note:** JSONPlaceholder simulates POST, PUT, and DELETE operations. These operations return representative responses but do not permanently modify the underlying database.

## Part 2 – Performance Testing with Apache JMeter

Apache JMeter was used to perform basic load testing against the JSONPlaceholder API.

### Test Configuration

| Configuration | Value |
|---|---|
| Test Type | Load Testing |
| Target Endpoint | `https://jsonplaceholder.typicode.com/posts` |
| HTTP Method | GET |
| Number of Threads (Users) | 10 |
| Ramp-up Period | 5 seconds |
| Loop Count | 5 |
| Total Samples | 50 |
| JMeter Version | 5.6.3 |
| Java Version | 21 |

### How the Load Test Works

The Thread Group simulates 10 virtual users. JMeter starts these users over a 5-second ramp-up period.

Each virtual user executes the GET request 5 times.

Therefore:

`10 users × 5 iterations = 50 total requests`

### How to Run the JMeter Test

**Prerequisites:**
- Install Java (Java 21 was used for this project).
- Download and extract [Apache JMeter](https://jmeter.apache.org/download_jmeter.cgi).

**Execution steps:**

1. Open Apache JMeter.
2. Navigate to **File → Open**.
3. Select `JSONPlaceholder_Load_Test.jmx`.
4. Review the Thread Group configuration:
   - Number of Threads: 10
   - Ramp-up Period: 5 seconds
   - Loop Count: 5
5. Verify the HTTP Request sampler:
   - Protocol: HTTPS
   - Server Name: `jsonplaceholder.typicode.com`
   - Method: GET
   - Path: `/posts`
6. Confirm that the following listeners are available:
   - View Results Tree
   - Summary Report
   - Aggregate Report
7. Select **Run → Clear All** to clear previous results.
8. Click the green **Start** button.
9. Wait for all requests to complete.
10. Review the results in the listeners.

### JMeter Listeners

| Listener | Purpose |
|---|---|
| View Results Tree | Inspect individual requests, response codes, and response data |
| Summary Report | Review overall performance statistics |
| Aggregate Report | Analyze median response time and percentile metrics |

## Performance Test Results

The following figures are from the Aggregate Report of the completed test run.

| Metric | Result |
|---|---:|
| Total Samples | 50 |
| Average Response Time | 32 ms |
| Median Response Time | 22 ms |
| 90th Percentile (90% Line) | 59 ms |
| Throughput | 10.7 requests/sec |
| Error Percentage | 0.00% |

### Results Analysis

- **Average Response Time:** The average response time was 32 ms, indicating that requests completed relatively quickly during this test.
- **Median Response Time:** The median was 22 ms, meaning at least half of the requests completed within 22 ms.
- **90th Percentile:** 90% of the requests completed within 59 ms.
- **Throughput:** The test achieved approximately 10.7 requests per second.
- **Error Percentage:** JMeter recorded an error rate of 0.00%, indicating that all 50 requests completed successfully according to the configured success criteria.

Overall, the test demonstrated successful API responses under the configured load of 10 virtual users. These results represent a small, controlled load test rather than a comprehensive stress or capacity test. Performance may vary depending on network conditions and the availability of the public API.

## Screenshots & Evidence

The repository includes screenshots documenting the JMeter configuration and execution:

| Screenshot | Description |
|---|---|
| `Thread_Group_SS.png` | Thread Group configuration showing 10 users, 5-second ramp-up, and 5 loops |
| `View_Results_Tree_SS.png` | Individual request results and HTTP response validation |
| `Summary_Report_SS.png` | Overall JMeter performance statistics |
| `Aggregate_Report_SS.png` | Average, median, 90th percentile, throughput, and error percentage |

## Supporting Certificates

The following certificates are included as supporting evidence of learning and tool familiarity:

- **Introduction to API Testing with Postman**
- **API Testing and Basic Overview of JMeter**

## Key Learnings

Through this assignment, I gained practical experience in:

- Understanding REST APIs and HTTP methods.
- Creating and executing API requests using Postman.
- Writing automated assertions using JavaScript in Postman.
- Validating API response codes, structures, and data.
- Understanding the fundamentals of load testing.
- Configuring Thread Groups and HTTP Request samplers in JMeter.
- Interpreting performance metrics such as average response time, median, percentiles, throughput, and error rate.
- Documenting test results and maintaining testing artifacts.

## Disclaimer

This project was conducted for educational purposes using the publicly available JSONPlaceholder testing API. The performance results are specific to the test configuration and execution environment and should not be interpreted as a benchmark of production infrastructure.
