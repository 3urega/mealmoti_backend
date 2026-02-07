import * as assert from 'assert';
import { Before, After, Given, Then } from '@cucumber/cucumber';
import * as request from 'supertest';

import { BackendApp } from '../../../../../../src/app/backoffice/backend/BackendApp';

let _request: request.Test;
let application: BackendApp;
let _response: request.Response;

Before({ timeout: 30000 }, async function () {
  application = new BackendApp();
  await application.start();
});

After({ timeout: 10000 }, async () => {
  if (application) {
    await application.stop();
  }
});

Given('I send a GET request to {string}', (route: string) => {
  if (!application || !application.httpServer) {
    throw new Error('Application not started');
  }
  _request = request(application.httpServer).get(route);
});

Then('the response status code should be {int}', async (status: number) => {
  _response = await _request.expect(status);
});

Given('I send a PUT request to {string} with body:', (route: string, body: string) => {
  _request = request(application.httpServer)
    .put(route)
    .send(JSON.parse(body) as object);
});

Given('I send a POST request to {string} with body:', (route: string, body: string) => {
  _request = request(application.httpServer)
    .post(route)
    .send(JSON.parse(body) as object);
});

Then('the response should be empty', () => {
  assert.deepStrictEqual(_response.body, {});
});
