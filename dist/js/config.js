/*
 * Lead delivery settings. Fill ONE of the options below — see README.md.
 *
 * 1) bitrix24Webhook — incoming webhook of the company's Bitrix24 portal with CRM scope,
 *    e.g. 'https://auto-alliance.bitrix24.eu/rest/1/xxxxxxxxxxxx/'. Leads are created via crm.lead.add.
 * 2) endpoint — any URL that accepts a JSON POST (own backend, Make/Zapier hook, etc.).
 *
 * If both are empty, the form falls back to opening a pre-filled e-mail to fallbackEmail,
 * so no request is ever lost silently.
 */
window.ALLIANCE_CONFIG = {
  bitrix24Webhook: '',
  endpoint: '',
  fallbackEmail: 'office@alliance-group.if.ua',
};
