import { createSelector } from '@reduxjs/toolkit';
import { contactsAdapter } from './contactsSlice';

export const {
  selectAll: selectContacts,
  selectById: selectContactById,
  selectIds: selectContactIds,
} = contactsAdapter.getSelectors(state => state.contacts);

export const selectIsLoading = state => state.contacts.isLoading;

export const selectError = state => state.contacts.error;

export const selectFilter = state => state.filter;

export const selectFilteredContacts = createSelector(
  [selectContacts, selectFilter],
  (contacts, filter) => {
    const normalizedFilter = filter.toLowerCase().trim();
    return contacts.filter(contact =>
      contact.name.toLowerCase().includes(normalizedFilter)
    );
  }
);
