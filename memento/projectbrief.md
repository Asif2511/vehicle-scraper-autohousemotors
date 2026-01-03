# Project Brief: Vehicle Scraper

## 1. Overview

This project is a web scraping tool designed to extract vehicle information from various car dealership websites. It is built with TypeScript and utilizes XPath for precise data extraction.

## 2. Core Problem

The primary challenge is that dealership websites have inconsistent HTML structures. A scraper designed for one site will break on another. This project aims to create a flexible, scalable scraping solution that can adapt to different site layouts.

## 3. Key Goals

- **Data Extraction**: Scrape key vehicle details, including URL, title, price, odometer, stock number, description, and images.
- **Scalability**: Easily add support for new dealership websites with minimal code changes.
- **Robustness**: Handle variations in website structure, including sites with and without standardized "card" containers for listings.
- **Maintainability**: Ensure the codebase is well-typed, documented, and easy to understand.