import BookingForm from "../components/BookingForm";
import Loading from "../components/Loading";
import { useApi, usePageTitle } from "../lib/useApi";

export default function Book() {
  const { data, loading } = useApi("/api/services");
  usePageTitle("Book");

  if (loading) return <Loading />;

  return (
    <div className="page">
      <div className="wrap book-layout">
        <div>
          <p className="eyebrow">Commissions</p>
          <h1>Reserve the dark.</h1>
          <p className="lede">
            Tell us the season, the place if you have one, and who is coming. We answer within two days with a moon window, or with a frank no if the sky will not be worth the drive.
          </p>
          <p className="fine">
            A thirty percent retainer holds the date. Travel is quoted before you pay it. Weather that closes the sky moves the night. It does not keep the fee.
          </p>
        </div>
        <BookingForm services={data || []} />
      </div>
    </div>
  );
}
