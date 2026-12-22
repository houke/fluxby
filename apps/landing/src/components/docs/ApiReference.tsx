import { useEffect, useState, type ReactNode } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  API_EXAMPLES,
  requestCode,
  responseCode,
  type ApiExampleName,
} from '../../lib/api-examples';
import { localizeOpenApiSpec } from '../../lib/openapi-i18n';
import CodeBlock from './CodeBlock';

const METHOD_COLORS: Record<string, string> = {
  GET: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  POST: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  PATCH:
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  DELETE: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

const HEAD_CELL =
  'px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100';
const TEXT_CELL = 'px-4 py-3 text-sm text-gray-600 dark:text-gray-400';

export function MethodBadge({ method }: { method: string }) {
  return (
    <span
      className={`rounded px-2 py-1 text-xs font-semibold ${METHOD_COLORS[method]}`}
    >
      {method}
    </span>
  );
}

export function DocsTable({
  head,
  children,
}: {
  head: string[];
  children: ReactNode;
}) {
  return (
    <div className='not-prose mt-6 overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700'>
      <table className='min-w-full'>
        <thead className='bg-gray-50 dark:bg-gray-800'>
          <tr>
            {head.map((title) => (
              <th key={title} className={HEAD_CELL}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className='divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900'>
          {children}
        </tbody>
      </table>
    </div>
  );
}

export interface Field {
  name: string;
  type: string;
  description: string;
  /** Leave out for a table without the column. */
  required?: boolean;
}

export function FieldTable({ fields }: { fields: Field[] }) {
  const { t } = useLanguage();
  const { tableField, tableType, tableRequired, tableDescription, yes, no } =
    t.docs.common;
  const withRequired = fields.some((field) => field.required !== undefined);
  return (
    <DocsTable
      head={[
        tableField,
        tableType,
        ...(withRequired ? [tableRequired] : []),
        tableDescription,
      ]}
    >
      {fields.map((field) => (
        <tr key={field.name}>
          <td className='px-4 py-3'>
            <code className='text-sm'>{field.name}</code>
          </td>
          <td className={TEXT_CELL}>{field.type}</td>
          {withRequired && (
            <td className='px-4 py-3'>
              <span
                className={`rounded px-2 py-0.5 text-xs ${
                  field.required
                    ? METHOD_COLORS.GET
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                }`}
              >
                {field.required ? yes : no}
              </span>
            </td>
          )}
          <td className={TEXT_CELL}>{field.description}</td>
        </tr>
      ))}
    </DocsTable>
  );
}

export function Endpoint({ method, path }: { method: string; path: string }) {
  return (
    <div className='not-prose mt-6 flex items-center gap-2 overflow-hidden rounded-lg border border-gray-200 bg-white px-4 py-2 dark:border-gray-700 dark:bg-gray-800/50'>
      <MethodBadge method={method} />
      <code className='text-sm text-gray-700 dark:text-gray-300'>{path}</code>
    </div>
  );
}

/** The request and answer of one entry in API_EXAMPLES. */
export function ApiExampleBlock({ name }: { name: ApiExampleName }) {
  const { t } = useLanguage();
  const example = API_EXAMPLES[name];
  return (
    <div className='not-prose mt-6 space-y-4'>
      <CodeBlock
        code={requestCode(example)}
        language='javascript'
        title={t.docs.common.request}
      />
      <CodeBlock
        code={responseCode(example)}
        language='json'
        title={t.docs.common.response}
      />
    </div>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className='mt-12 text-2xl font-bold text-gray-900 dark:text-gray-100'>
      {children}
    </h2>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className='mt-6 text-lg font-semibold text-gray-900 dark:text-gray-100'>
      {children}
    </h3>
  );
}

export function Text({ children }: { children: ReactNode }) {
  return <p className='text-gray-600 dark:text-gray-400'>{children}</p>;
}

export function Note({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className='mt-6 rounded-xl border border-purple-200 bg-purple-50 p-6 dark:border-purple-800 dark:bg-purple-950/30'>
      <h3 className='mt-0 mb-2 flex items-center gap-2 text-lg font-semibold text-purple-900 dark:text-purple-200'>
        <span>{icon}</span>
        {title}
      </h3>
      <p className='mb-0 text-purple-800 dark:text-purple-300'>{children}</p>
    </div>
  );
}

/** Title, introduction, content and the full list of endpoints of one guide. */
export function ApiPage({
  title,
  subtitle,
  prefix,
  children,
}: {
  title: string;
  subtitle: string;
  prefix?: string;
  children: ReactNode;
}) {
  return (
    <article className='prose prose-gray dark:prose-invert max-w-none'>
      <h1 className='mb-4 text-4xl font-bold text-gray-900 dark:text-gray-100'>
        {title}
      </h1>
      <p className='text-xl text-gray-600 dark:text-gray-400'>{subtitle}</p>
      {children}
      {prefix && <EndpointList prefix={prefix} />}
    </article>
  );
}

interface OpenApiSpec {
  paths: Record<string, Record<string, { summary?: string }>>;
}

/** All endpoints below a path, straight from the OpenAPI specification. */
export function EndpointList({ prefix }: { prefix: string }) {
  const { t, language } = useLanguage();
  const [spec, setSpec] = useState<OpenApiSpec | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}openapi.json`)
      .then((response) => response.json())
      .then((loaded: OpenApiSpec) => {
        if (active) setSpec(loaded);
      })
      .catch(() => {
        // The guide above is still useful without the list.
      });
    return () => {
      active = false;
    };
  }, []);

  if (!spec) return null;
  const endpoints = Object.entries(localizeOpenApiSpec(spec, language).paths)
    .filter(([path]) => path === prefix || path.startsWith(`${prefix}/`))
    .flatMap(([path, methods]) =>
      Object.entries(methods).map(([method, { summary }]) => ({
        method: method.toUpperCase(),
        path: path.replace(/\{(\w+)\}/g, ':$1'),
        summary,
      }))
    );

  return (
    <>
      <Heading>{t.docs.common.allEndpoints}</Heading>
      <DocsTable
        head={[
          t.docs.common.method,
          t.docs.common.endpoint,
          t.docs.common.tableDescription,
        ]}
      >
        {endpoints.map(({ method, path, summary }) => (
          <tr key={`${method} ${path}`}>
            <td className='px-4 py-3'>
              <MethodBadge method={method} />
            </td>
            <td className='px-4 py-3'>
              <code className='text-sm'>{path}</code>
            </td>
            <td className={TEXT_CELL}>{summary}</td>
          </tr>
        ))}
      </DocsTable>
    </>
  );
}
