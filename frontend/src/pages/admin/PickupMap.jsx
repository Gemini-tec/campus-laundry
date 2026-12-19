import { Link } from "react-router-dom";
import "./PickupMap.css";

const pickupOrders = [
  {
    id: "#CL-0128",
    customer: "John Kamadi",
    location: "Main Gate",
    hostel: "Hostel A",
    room: "Room 14",
    time: "10:30 AM",
    status: "Washing",
    type: "Pickup",
  },
  {
    id: "#CL-0127",
    customer: "Mary Wanjiku",
    location: "Hostel Area",
    hostel: "Hostel B",
    room: "Room 27",
    time: "11:15 AM",
    status: "Ready",
    type: "Delivery",
  },
  {
    id: "#CL-0126",
    customer: "Brian Otieno",
    location: "Student Centre",
    hostel: "Hostel C",
    room: "Room 08",
    time: "12:00 PM",
    status: "Picked Up",
    type: "Pickup",
  },
  {
    id: "#CL-0125",
    customer: "Faith Achieng",
    location: "Library Area",
    hostel: "Hostel A",
    room: "Room 32",
    time: "1:30 PM",
    status: "Out for Delivery",
    type: "Delivery",
  },
];

const statusClass = {
  Washing: "map-status-washing",
  Ready: "map-status-ready",
  "Picked Up": "map-status-picked",
  "Out for Delivery": "map-status-delivery",
};

function PickupMap() {
  return (
    <main className="admin-map-page">
      <section className="admin-map-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Pickup & Delivery</h1>
          <p>
            Monitor customer pickup and delivery locations and organize daily
            laundry movement.
          </p>
        </div>

        <Link to="/admin/dashboard" className="admin-secondary-button">
          Back to Dashboard
        </Link>
      </section>

      <section className="admin-map-summary">
        <article>
          <span>Today's Pickups</span>
          <strong>12</strong>
          <small>Scheduled pickups</small>
        </article>

        <article>
          <span>Deliveries</span>
          <strong>8</strong>
          <small>Scheduled deliveries</small>
        </article>

        <article>
          <span>GPS Locations</span>
          <strong>17</strong>
          <small>Locations available</small>
        </article>

        <article>
          <span>Awaiting Location</span>
          <strong>3</strong>
          <small>Manual location needed</small>
        </article>
      </section>

      <section className="admin-map-layout">
        <article className="admin-map-panel">
          <div className="admin-map-panel-header">
            <div>
              <h2>Campus Map</h2>
              <p>Pickup and delivery locations will appear here.</p>
            </div>

            <span className="map-live-indicator">
              <i></i>
              Location Ready
            </span>
          </div>

          <div className="campus-map-placeholder">
            <div className="map-grid"></div>

            <div className="map-road map-road-one"></div>
            <div className="map-road map-road-two"></div>
            <div className="map-road map-road-three"></div>

            <div className="map-building building-one">Hostel A</div>
            <div className="map-building building-two">Hostel B</div>
            <div className="map-building building-three">
              Student Centre
            </div>
            <div className="map-building building-four">Library</div>

            <div className="map-marker marker-one">
              <span>1</span>
            </div>

            <div className="map-marker marker-two">
              <span>2</span>
            </div>

            <div className="map-marker marker-three">
              <span>3</span>
            </div>

            <div className="map-marker marker-four">
              <span>4</span>
            </div>

            <div className="map-center-message">
              <strong>Campus Location Map</strong>
              <span>
                Leaflet / OpenStreetMap integration will be connected here.
              </span>
            </div>
          </div>

          <div className="map-legend">
            <span>
              <i className="legend-pickup"></i>
              Pickup
            </span>

            <span>
              <i className="legend-delivery"></i>
              Delivery
            </span>

            <span>
              <i className="legend-location"></i>
              Customer Location
            </span>
          </div>
        </article>

        <aside className="admin-location-panel">
          <div className="admin-location-panel-header">
            <div>
              <h2>Today's Routes</h2>
              <p>Scheduled pickup and delivery stops.</p>
            </div>
          </div>

          <div className="location-order-list">
            {pickupOrders.map((order) => (
              <article className="location-order" key={order.id}>
                <div className="location-order-top">
                  <strong>{order.id}</strong>

                  <span
                    className={`location-type ${
                      order.type === "Pickup"
                        ? "location-type-pickup"
                        : "location-type-delivery"
                    }`}
                  >
                    {order.type}
                  </span>
                </div>

                <h3>{order.customer}</h3>

                <div className="location-details">
                  <span>{order.location}</span>
                  <span>
                    {order.hostel} · {order.room}
                  </span>
                  <span>{order.time}</span>
                </div>

                <div className="location-order-bottom">
                  <span
                    className={`map-order-status ${
                      statusClass[order.status] || ""
                    }`}
                  >
                    {order.status}
                  </span>

                  <button type="button">Navigate</button>
                </div>
              </article>
            ))}
          </div>
        </aside>
      </section>

      <section className="admin-location-info">
        <div>
          <span className="info-icon">⌖</span>
          <div>
            <strong>Location integration</strong>
            <p>
              Customer GPS coordinates, campus locations, and map navigation
              will be connected during the API integration phase.
            </p>
          </div>
        </div>

        <Link to="/admin/orders">View Orders →</Link>
      </section>
    </main>
  );
}

export default PickupMap;
