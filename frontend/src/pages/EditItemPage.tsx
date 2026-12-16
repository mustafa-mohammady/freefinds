import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { editItem, getMyItem } from '../api/items';
import ItemForm, { type ItemValues } from '../components/item/ItemForm';
import { useMessage } from '../components/messages/messageContext';
import PageHeader from '../components/PageHeader';

export default function EditItemPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const showMessage = useMessage();

  const [values, setValues] = useState<ItemValues | null>(null);
  const [error, setError] = useState('');

  // Load the item and fill in the form
  useEffect(() => {
    getMyItem(id)
      .then((item) =>
        setValues({
          title: item.title,
          category: item.category,
          address: item.address,
          point: { lat: item.latitude, lng: item.longitude },
          details: item.details,
          photos: item.photos.map((photo) => ({ preview: photo.url, publicId: photo.publicId })),
        }),
      )
      .catch((loadError: Error) => setError(loadError.message));
  }, [id]);

  async function save(formData: FormData) {
    await editItem(id, formData);
    showMessage({ text: 'Changes saved' });
    navigate('/my-items'); // TODO: the details page, when it exists (#205)
  }

  return (
    <>
      <PageHeader
        title="Edit item"
        subtitle="Change the text, remove photos or take new ones. Changes are visible to everyone right after saving."
      />

      {!values && !error && <p className="text-gray-600">Loading…</p>}

      {error && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <p className="text-gray-700">{error}</p>
          <Link
            to="/my-items"
            className="mt-3 inline-block font-semibold text-brand hover:underline"
          >
            Back to My items
          </Link>
        </div>
      )}

      {values && <ItemForm initial={values} onSave={save} />}
    </>
  );
}
