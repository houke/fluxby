import { useLanguage } from '../../contexts/LanguageContext';
import {
  ApiExampleBlock,
  ApiPage,
  Endpoint,
  FieldTable,
  Heading,
  SubHeading,
  Text,
} from '../../components/docs/ApiReference';
import { Link } from 'react-router-dom';

export default function DocsTransactions() {
  const { t } = useLanguage();
  const text = t.docs.transactions;

  return (
    <ApiPage
      title={text.title}
      subtitle={text.subtitle}
      prefix='/api/transactions'
    >
      <Heading>{text.listTitle}</Heading>
      <Text>{text.listText}</Text>
      <Endpoint method='GET' path='/api/transactions' />
      <SubHeading>{text.queryParams}</SubHeading>
      <FieldTable
        fields={[
          {
            name: 'startDate',
            type: 'string',
            description: text.startDateDesc,
          },
          { name: 'endDate', type: 'string', description: text.endDateDesc },
          { name: 'type', type: 'string', description: text.typeDesc },
          {
            name: 'categoryId',
            type: 'number',
            description: text.categoryDesc,
          },
          { name: 'accountId', type: 'number', description: text.accountDesc },
          { name: 'search', type: 'string', description: text.searchDesc },
          {
            name: 'minAmount, maxAmount',
            type: 'number',
            description: text.amountDesc,
          },
          { name: 'limit', type: 'number', description: text.limitDesc },
          { name: 'offset', type: 'number', description: text.offsetDesc },
        ]}
      />
      <Text>{text.moreFilters}</Text>
      <ApiExampleBlock name='transactionsList' />

      <Heading>{text.createTitle}</Heading>
      <Text>{text.createText}</Text>
      <Endpoint method='POST' path='/api/transactions' />
      <ApiExampleBlock name='transactionsCreate' />

      <Heading>{text.updateTitle}</Heading>
      <Text>{text.updateText}</Text>
      <Endpoint method='PATCH' path='/api/transactions/:id' />
      <ApiExampleBlock name='transactionsUpdate' />

      <Heading>{text.importTitle}</Heading>
      <Text>
        {text.importText} <Link to='/docs/import'>{t.docs.import.title}</Link>
      </Text>
    </ApiPage>
  );
}
