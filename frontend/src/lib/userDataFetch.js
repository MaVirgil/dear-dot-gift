import { fetchHelper } from "./fetchHelper.js";

async function getUserData() {
  return await fetchHelper(
    '/api/user-data'
  ); 
}

/*************
* RECIPIENTS *
**************/

async function postRecipient(recipient) {
  return await fetchHelper(
    '/api/recipients',
    'POST',
    recipient,
  );
}

async function patchRecipient(fields, id) {
  console.log('calling with id:', id);
  return await fetchHelper(
    `/api/recipients/${id}`,
    'PATCH',
    fields
  );
}

async function deleteRecipient(id) {
  return await fetchHelper(
    `/api/recipients/${id}`,
    'DELETE',
  );
}

/*************
 * OCCASIONS *
 *************/

async function postOccasion(occasion, recipientId) {
  return await fetchHelper(
    `/api/recipients/${recipientId}/occasions`,
    'POST',
    occasion,
  );
}

async function patchOccasion(fields, id) {
  return await fetchHelper(
    `/api/occasions/${id}`,
    'PATCH',
    fields,
  );
}

async function deleteOccasion(id) {
  return await fetchHelper(
    `/api/occasions/${id}`,
    'DELETE',
  );
}

/**************
 * GIFT-IDEAS *
 **************/

async function postGiftIdea(giftIdea, recipientId) {
  return await fetchHelper(
    `/api/recipients/${recipientId}/gift-ideas`,
    'POST',
    giftIdea,
  );
}

async function patchGiftIdea(fields, id) {
  return await fetchHelper(
    `/api/gift-ideas/${id}`,
    'PATCH',
    fields
  );
}

async function deleteGiftIdea(id) {
  return await fetchHelper(
    `/api/gift-ideas/${id}`,
    'DELETE',
  );
}

export default {
  getUserData,
  postRecipient,
  patchRecipient,
  deleteRecipient,
  postOccasion,
  patchOccasion,
  deleteOccasion,
  postGiftIdea,
  patchGiftIdea,
  deleteGiftIdea,
}