# 10Pearls Shine Internship

A collection of assignments, practical exercises, and learning outcomes completed during the **10Pearls Shine Internship Program — Cohort 10**.

## About This Repository

This repository documents my learning journey throughout the 10Pearls Shine Internship, with a focus on developing practical skills in **Quality Assurance (QA)**, particularly Manual Software Testing, API Testing, Performance Testing, and Automation Testing.

It serves as a central place to organize my internship assignments, document my understanding of QA concepts, and demonstrate my progress through hands-on exercises and practical projects.

## Learning Areas

Throughout this internship, I aim to develop knowledge and practical experience in the following areas:

- **Software Testing Fundamentals** — Understanding software testing principles, methodologies, and processes.
- **Manual Testing** — Requirement analysis, test scenarios, test cases, defect reporting, and test execution.
- **Automation Testing** — Learning automation tools, frameworks, scripting techniques, and automation best practices.
- **Requirement Analysis** — Understanding business requirements and translating them into testable documentation.
- **API Testing** — Validating API functionality, HTTP methods, response codes, response structures, and automated assertions.
- **Performance Testing** — Understanding basic load testing, virtual users, response times, throughput, and error rates.
- **UI Automation** — Automating browser interactions, validating user workflows, and testing web application functionality.
- **Page Object Model (POM)** — Applying design patterns to create maintainable and reusable automation frameworks.
- **Bug Reporting** — Identifying, analyzing, prioritizing, and documenting software defects.
- **Quality Assurance Practices** — Exploring industry-standard QA workflows and best practices.

## Assignments

| # | Assignment | Description | Status |
|---|---|---|---|
| 01 | [Requirement Analysis](./Requirement%20Analysis/) | Analyzing an Online Book Store system and documenting functional requirements, non-functional requirements, user stories, and Gherkin acceptance criteria. | Completed |
| 02 | [Test Plan and Test Cases](./Test%20Plan%20and%20Test%20Cases/) | Creating a high-level test plan, designing 78 test cases across 7 test suites, managing test cases in Testworthy, simulating test execution, and generating execution reports. | Completed |
| 03 | [Bug Reporting](./Bug%20Reporting/) | Researching reported defects, documenting structured bug reports, evaluating defect severity and priority, and preparing release notes. | Completed |
| 04 | [API Testing and Basic Performance Testing](./API%20Testing/) | Performing functional API testing and automated response validation using Postman, followed by basic load testing and performance analysis using Apache JMeter. | Completed |
| 05 | [UI Automation Testing with Playwright](./Playwright%20Automation%20Project/) | Automating Daraz.pk user workflows using Playwright and JavaScript, applying the Page Object Model, implementing search and product filters, validating product results, and checking delivery information. | Completed |

## Assignment Highlights

### Assignment 01 – Requirement Analysis

- Analyzed the business requirements of a hypothetical Online Book Store.
- Identified functional and non-functional requirements.
- Developed structured user stories.
- Created acceptance criteria using Gherkin syntax.

### Assignment 02 – Test Plan and Test Cases

- Prepared a high-level test plan.
- Created 7 test suites containing 78 test cases.
- Organized test cases using Testworthy.
- Performed simulated test execution using Pass, Fail, and Blocked statuses.
- Generated a test execution report.
- Exported test case records from Testworthy in CSV format.

**Note:** Assignment 02 used a hypothetical application. Test execution results were simulated for academic purposes and do not represent testing performed against a live application. The CSV export contains the test case metadata made available by Testworthy; complete test steps, expected results, and execution statuses were not available in its export.

### Assignment 03 – Bug Reporting

- Found defects in a sample web application.
- Compiled structured bug reports covering defect descriptions, reproduction steps, expected and actual results, severity, and priority.
- Categorized findings across functional, validation, UI/UX, and usability areas.
- Prepared release notes summarizing the reported defects and overall quality observations.
- Organized the bug reports and release notes in an Excel workbook.

### Assignment 04 – API Testing and Basic Performance Testing

**Part 1: API Testing with Postman**

- Tested the JSONPlaceholder public REST API.
- Performed GET, POST, PUT, and DELETE operations.
- Validated HTTP status codes and response structures.
- Created automated test scripts using JavaScript assertions in Postman.
- Tested responses for valid and non-existent resources.
- Organized API requests into a Postman collection.

**Part 2: Performance Testing with Apache JMeter**

- Configured a JMeter Thread Group with 10 virtual users, a 5-second ramp-up period, and 5 iterations.
- Created an HTTP Request sampler to test the `/posts` endpoint.
- Executed a basic load test consisting of 50 requests.
- Used View Results Tree, Summary Report, and Aggregate Report to inspect and analyze test results.
- Evaluated average response time, median response time, 90th percentile, throughput, and error percentage.

**Performance Test Results:**

| Metric | Result |
|---|---:|
| Total Requests | 50 |
| Average Response Time | 32 ms |
| Median Response Time | 22 ms |
| 90th Percentile | 59 ms |
| Throughput | 10.7 requests/sec |
| Error Percentage | 0.00% |

**Note:** The performance test was conducted against JSONPlaceholder for educational purposes using a limited load configuration. JSONPlaceholder simulates POST, PUT, and DELETE operations; these operations do not permanently modify its underlying database. Performance results may vary depending on network conditions and API availability.

### Assignment 05 – UI Automation Testing with Playwright

**Technology Stack:** Playwright, JavaScript, Node.js, Chromium

- Developed automated browser tests for Daraz.pk using Playwright.
- Implemented the Page Object Model (POM) to separate page-specific interactions from test logic.
- Automated navigation to Daraz.pk and product searches using the search functionality.
- Applied brand and price filters, including a price range of PKR 500–5000.
- Identified and counted product cards using page locators.
- Asserted that search results were available.
- Opened a product details page and validated its URL and page title.
- Checked the product's delivery information to identify whether Free Shipping or Standard Delivery was displayed.
- Organized the project into reusable page objects, test scripts, and test data.
- Configured Playwright to execute tests using Chromium and generate HTML test reports.

**Test Execution Results:**

| Metric | Result |
|---|---:|
| Test Cases Executed | 1 |
| Passed | 1 |
| Failed | 0 |
| Execution Time | 15.6 seconds |
| Product Cards Found | 40 |
| Selected Product Delivery | Standard Delivery |

**Note:** The selected product displayed Standard Delivery rather than Free Shipping. The automation test verified the available delivery information and recorded this observation instead of assuming that Free Shipping was available. Results reflect the products and delivery information displayed during the test execution.

## Objectives

My primary objectives throughout this internship are to:

1. Develop a strong foundation in Manual and Automation Testing.
2. Understand how QA engineers analyze and validate software requirements.
3. Improve test case design and defect identification skills.
4. Gain hands-on experience with industry-relevant testing tools.
5. Learn API functional testing and basic performance testing techniques.
6. Develop browser automation skills using Playwright and JavaScript.
7. Understand reusable automation architecture and the Page Object Model.
8. Apply software testing concepts to realistic application scenarios.
9. Build the technical and analytical skills required of a professional QA Engineer.

## Tools & Technologies

Tools and technologies used or explored during the internship:

- **Testworthy** — Test case management, test suite organization, test execution, and reporting.
- **Postman** — API request execution, functional validation, and automated API testing.
- **Apache JMeter** — Basic load testing and performance analysis.
- **Playwright** — Browser automation and end-to-end UI testing.
- **JavaScript** — Writing automated test scripts, assertions, and browser automation logic.
- **Node.js and npm** — JavaScript runtime and project dependency management.
- **Chromium** — Browser used for automated test execution.
- **Microsoft Word** — Test plan and QA documentation.
- **Microsoft Excel** — Bug report documentation and release notes.
- **Git and GitHub** — Version control, assignment management, and documentation.

This section will be updated as I gain experience with additional testing tools and technologies.

## Progress & Updates

This repository is continuously updated with new assignments, practical exercises, and documentation throughout the internship.

Each assignment represents a step in developing practical QA skills, improving testing techniques, and understanding real-world software testing workflows.

## Author

**Nehan Shah**

Computer Science Student | QA Intern

- GitHub: [@shahnhn](https://github.com/shahnhn)

---

*Learning, testing, identifying defects, and continuously improving.*
