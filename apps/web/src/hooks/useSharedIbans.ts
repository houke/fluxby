import {
  useQuery,
  useMutation,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useProfile } from '@/contexts/ProfileContext';
import { useToast } from '@/contexts/ToastContext';
import { useLanguage } from '@/contexts/LanguageContext';
import type { SharedIban } from '@fluxby/shared';

/**
 * Refresh everything that shows contacts or their transactions. Contact lists
 * do not refetch when a page opens, so inactive ones are refreshed as well.
 */
export const refreshContacts = (
  queryClient: QueryClient,
  profileId: string | null
) =>
  Promise.all(
    [
      'addressbook',
      'suggestedContacts',
      'topAccounts',
      'sharedIbans',
      'transactions',
      'contact-transactions',
    ].map((key) =>
      queryClient.invalidateQueries({
        queryKey: [key, profileId],
        refetchType: 'all',
      })
    )
  );

export function useSharedIbans() {
  const { activeProfileId } = useProfile();
  const { t } = useLanguage();
  const toast = useToast();
  const queryClient = useQueryClient();

  const { data: sharedIbans = [], isLoading } = useQuery<SharedIban[]>({
    queryKey: ['sharedIbans', activeProfileId],
    queryFn: () => api.getSharedIbans(),
    enabled: !!activeProfileId,
  });

  const detectSharedMutation = useMutation({
    mutationFn: api.detectSharedIbans,
    onSuccess: (result) => {
      void refreshContacts(queryClient, activeProfileId);

      const { detected: detectedCount, addedToShared: addedCount } = result;

      if (addedCount > 0) {
        toast.success(
          t.addressBook.sharedIbansDetected
            .replace('{added}', String(addedCount))
            .replace('{detected}', String(detectedCount))
        );
      } else if (detectedCount > 0) {
        toast.info(
          t.addressBook.sharedIbansDetected
            .replace('{added}', '0')
            .replace('{detected}', String(detectedCount))
        );
      } else {
        toast.info(t.addressBook.noSharedIbansFound);
      }
    },
    onError: (error: Error) => toast.error(error),
  });

  const resolveSharedMutation = useMutation({
    mutationFn: (data: {
      iban: string;
      name: string;
      originalNames: string[];
      contactId?: string;
    }) =>
      api.resolveSharedIban(
        data.iban,
        data.name,
        data.originalNames,
        data.contactId
      ),
    onSuccess: async (result) => {
      await refreshContacts(queryClient, activeProfileId);

      const data = result as { data?: { transactionsUpdated?: number } };
      toast.success(
        t.addressBook.contactAddedTransactionsUpdated.replace(
          '{count}',
          String(data.data?.transactionsUpdated || 0)
        )
      );
    },
    onError: (error: Error) => {
      if (error.message.includes('already exists')) {
        toast.error(t.addressBook?.contactAlreadyExists);
      } else {
        toast.error(t.addressBook?.errorAddingContact);
      }
    },
  });

  const addIbanToContactMutation = useMutation({
    mutationFn: ({ contactId, iban }: { contactId: string; iban: string }) =>
      api.addContactIban(contactId, iban),
    onSuccess: async () => {
      await refreshContacts(queryClient, activeProfileId);
      toast.success(t.addressBook?.assignedToContact);
    },
    onError: (error: Error) =>
      toast.error(error.message || t.addressBook?.assignIbanError),
  });

  return {
    sharedIbans,
    isLoading,
    detectSharedMutation,
    resolveSharedMutation,
    addIbanToContactMutation,
  };
}
