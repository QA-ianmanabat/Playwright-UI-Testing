import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('about:blank');
  await page.goto('https://playground.bondaracademy.com/');
  await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard');
  await page.getByRole('link', { name: 'Forms' }).click();
  await page.getByRole('link', { name: 'Form Layouts' }).click();
  await page.getByRole('textbox', { name: 'Jane Doe' }).click();
  await page.getByRole('textbox', { name: 'Jane Doe' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Jane Doe' }).fill('I');
  await page.getByRole('textbox', { name: 'Jane Doe' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Jane Doe' }).fill('Ian ');
  await page.getByRole('textbox', { name: 'Jane Doe' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Jane Doe' }).fill('Ian M');
  await page.getByRole('textbox', { name: 'Jane Doe' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Jane Doe' }).fill('Ian Manabat');
  await page.locator('form').filter({ hasText: 'Remember meSubmit' }).getByPlaceholder('Email').click();
  await page.locator('form').filter({ hasText: 'Remember meSubmit' }).getByPlaceholder('Email').fill('test@gmail.com');
  await page.locator('.custom-checkbox').first().click();
  await page.locator('form').filter({ hasText: 'Remember meSubmit' }).getByLabel('Remember me').check();
  await page.getByTestId('inputEmail1').click();
  await page.locator('form').filter({ hasText: 'Remember meSubmit' }).getByRole('button').click();
  await page.locator('form').filter({ hasText: 'Remember meSubmit' }).getByRole('button').click();
});