# Product Context

## 1. The "Why"

This project exists to centralize vehicle data from multiple, disparate dealership websites into a single, structured format. This enables easier analysis, comparison, and integration with other systems.

## 2. Problem Solved

The scraper solves the tedious and error-prone manual process of collecting vehicle data. It provides an automated, reliable way to gather up-to-date information.

## 3. How It Should Work

The scraper should be configurable to support new sites by simply adding a new configuration object with the appropriate base URLs and XPaths. It should gracefully handle sites with different layouts, such as those with or without repeating "card" elements for vehicle listings.

## 4. User Experience

The primary user is a developer who will be configuring and running the scraper. The experience should be straightforward:
- **Configuration**: Adding a new site should be as simple as defining its URLs and XPaths.
- **Execution**: The scraper should run from the command line and output structured data.
- **Maintenance**: The code should be clear and well-documented, making it easy to debug and extend.