import { expect, test } from '@playwright/test'

test('SAA-C03: dashboard shows the exam facts from its blueprint', async ({ page }) => {
  await page.goto('./#/saa-c03')
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'SAA-C03: AWS Certified Solutions Architect - Associate',
    }),
  ).toBeVisible()
  await expect(page.getByText('65 questions in 130 minutes')).toBeVisible()
  await expect(page.getByText('scaled score of 720 passes', { exact: false })).toBeVisible()
})

test('SAA-C03: a lesson renders', async ({ page }) => {
  await page.goto('./#/saa-c03/s/1.1/review')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Design secure access to AWS resources' }),
  ).toBeVisible()
})

test('SAA-C03: Diagnostic draws 65 questions with a 130-minute timer', async ({ page }) => {
  await page.goto('./#/saa-c03/test/new?kind=diagnostic')
  await expect(page.getByText('Timed (130 minutes)', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: 'Start Diagnostic Exam' }).click()
  await expect(page.getByRole('timer')).toBeVisible()
  await expect(page.getByRole('heading', { level: 2, name: 'Question 1 of 65' })).toBeVisible()
})
