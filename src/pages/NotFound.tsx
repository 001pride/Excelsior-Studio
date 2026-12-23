import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui';

export default function NotFound() {
  return (
    <PageHeader title="This page is out of the spotlight." actions={<><Link to="/" className="btn-gold">Go to the home page</Link><Link to="/contact" className="btn-ghost-dark">Contact us</Link></>}>
      <p>Error 404: the address may be mistyped, or the page may have moved.</p>
    </PageHeader>
  );
}
