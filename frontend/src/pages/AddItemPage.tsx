import { useNavigate } from 'react-router';
import { addItem } from '../api/items';
import ItemForm from '../components/item/ItemForm';
import { useMessage } from '../components/messages/messageContext';
import PageHeader from '../components/PageHeader';

export default function AddItemPage() {
  const navigate = useNavigate();
  const showMessage = useMessage();

  async function save(formData: FormData) {
    await addItem(formData);
    showMessage({ text: "Item uploaded! It's now visible to everyone." });
    navigate('/my-items');
  }

  return (
    <>
      <PageHeader
        title="Add a free item"
        subtitle="Something you don't need anymore? Someone else will be happy to have it."
      />
      <ItemForm onSave={save} />
    </>
  );
}
