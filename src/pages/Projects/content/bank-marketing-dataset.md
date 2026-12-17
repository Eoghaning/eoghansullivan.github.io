---
title: Bank Marketing Dataset
subtitle: Marketing Campaign Data Analysis
desc: Analyses Portuguese bank campaign data to explore which customer and campaign factors are associated with term-deposit subscriptions.
tags:
  - Python
  - Pandas
  - Matplotlib
  - Data Analysis
  - Data Visualization
detail: 11,162 records · 66.2% best accuracy
type: main
links:
  GitHub Repo: https://github.com/Eoghaning/BankMarketingDataset
---

Group project analysing a Portuguese bank's marketing campaign to understand which customer characteristics and prior campaign outcomes are associated with subscribing to a term deposit. The report describes 11,162 customer records and examines age, account balance, campaign contacts, job, marital status, housing-loan status, and the previous campaign outcome.

![Kaggle data and server illustration](BankMarketing-Kaggle.png)

## Analysis workflow

- Checked the selected data for missing values and reviewed the distribution of each feature.
- Compared mean, median, and mode for numerical and categorical data, and created Matplotlib plots to make the distributions and subscription rates easier to interpret.
- Trained and compared decision-tree classifiers using Information Gain, Gain Ratio, and Gini Index to predict the `deposit` outcome.
- Tested tree depths from 4 to 15 and compared model accuracy and feature importance.

## Findings

The best reported accuracy was 66.2% with the Gini Index at depth 7. Increasing tree depth improved accuracy up to about depth 7, after which results plateaued. Previous campaign outcome (`poutcome`) was the strongest feature across the three tree methods. The analysis also found account balance to be positively skewed, with a mean well above its median.

The repository includes the analysis script, report, and plots. The source CSV is not included; set the `BANK_MARKETING_CSV` environment variable to a downloaded dataset before running the script. Check the row count when choosing a dataset variant, as the report's 11,162 records may differ from other published versions.
