import {useState} from 'react';
import {FolderOpen, Loader2, Plus, Trash2, Wrench} from 'lucide-react';
import {useData} from '../context/DataContext';

export default function AdminForm({type, title, fields, label}) {
  const {data, add, remove} = useData();
  const [busy, setBusy] = useState(false);
  const items = data[type];
  const Icon = type === 'projects' ? FolderOpen : Wrench;

  const submit = async e => {
    e.preventDefault();
    const form = e.target;
    setBusy(true);
    if (await add(type, Object.fromEntries(new FormData(form)))) form.reset();
    setBusy(false);
  };

  const onDelete = async item => {
    if (!confirm(`Delete "${item[label]}"?`)) return;
    setBusy(true);
    await remove(type, item.id);
    setBusy(false);
  };

  return (
    <div className="card relative overflow-hidden">
      <span aria-hidden="true" className="bg-grad absolute inset-x-0 top-0 h-1" />

      <div className="mb-6 flex items-center gap-3">
        <span className="rounded-lg bg-brand/10 p-3 text-brand dark:text-pop">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h2 className="text-xl font-semibold">{title}</h2>
        <span className="ml-auto rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold">
          {items.length}
        </span>
      </div>

      <form onSubmit={submit} className="space-y-4">
        {fields.map(([name, text, required = true]) => {
          const Field = name === 'desc' || name === 'items' ? 'textarea' : 'input';
          return (
            <label key={name} className="block">
              <span className="mb-1 block text-xs font-semibold">
                {text}{!required && <span className="text-slate-400"> (optional)</span>}
              </span>
              <Field name={name} required={required} rows={Field === 'textarea' ? 3 : undefined}
                className="field text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30" />
            </label>
          );
        })}

        <button disabled={busy}
          className="bg-grad flex w-full items-center justify-center gap-2 rounded-lg py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50">
          {busy
            ? <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            : <Plus size={18} aria-hidden="true" />}
          {busy ? 'Saving...' : 'Add'}
        </button>
      </form>

      <ul className="mt-6 max-h-80 space-y-2 overflow-y-auto">
        {items.length === 0 && (
          <li className="rounded-lg border border-dashed border-slate-300 p-4 text-center text-sm dark:border-white/15">
            Nothing here yet. Add your first one above.
          </li>
        )}
        {items.map(item => (
          <li key={item.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm transition hover:border-brand/50 dark:border-white/10">
            <span className="min-w-0 truncate font-semibold">{item[label]}</span>
            <button type="button" disabled={busy} onClick={() => onDelete(item)}
              aria-label={`Delete ${item[label]}`}
              className="rounded-md p-2 text-red-500 transition hover:bg-red-500/10 disabled:opacity-50">
              <Trash2 size={18} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}