import { Link } from "react-router-dom";
import { useState } from "react";
import "./NewOrder.css";

const packages = [
  {
    id: "half",
    name: "½ Basket",
    price: 180,
    description: "Perfect for a smaller laundry load.",
  },
  {
    id: "three-quarter",
    name: "¾ Basket",
    price: 250,
    description: "A balanced option for your weekly laundry.",
  },
  {
    id: "full",
    name: "Full Basket",
    price: 300,
    description: "Ideal for a larger laundry load.",
  },
];

function NewOrder() {
  const [selectedPackage, setSelectedPackage] = useState("three-quarter");
  const [quantity, setQuantity] = useState(1);
  const [serviceType, setServiceType] = useState("pickup");
  const [location, setLocation] = useState("");
  const [hostel, setHostel] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [notes, setNotes] = useState("");

  const selectedPackageData = packages.find(
    (item) => item.id === selectedPackage
  );

  const total = selectedPackageData.price * quantity;

  function handleSubmit(event) {
    event.preventDefault();

    console.log({
      package: selectedPackage,
      quantity,
      service_type: serviceType,
      location,
      hostel,
      room_number: roomNumber,
      pickup_time: pickupTime,
      customer_notes: notes,
      total_price: total,
    });
  }

  return (
    <main className="new-order-page">
      <section className="new-order-section">
        <div className="new-order-container">
          <div className="new-order-header">
            <div>
              <Link
                to="/customer/dashboard"
                className="new-order-back"
              >
                ← Back to Dashboard
              </Link>

              <span className="new-order-eyebrow">
                LAUNDRY BOOKING
              </span>

              <h1>Book a new laundry order</h1>

              <p>
                Choose your laundry package, pickup details, and
                preferred time.
              </p>
            </div>
          </div>

          <form
            className="new-order-layout"
            onSubmit={handleSubmit}
          >
            <div className="new-order-form">
              <section className="order-form-card">
                <div className="order-card-heading">
                  <span>01</span>

                  <div>
                    <h2>Choose your package</h2>
                    <p>Select the laundry basket size you need.</p>
                  </div>
                </div>

                <div className="package-options">
                  {packages.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className={`package-option ${
                        selectedPackage === item.id
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        setSelectedPackage(item.id)
                      }
                    >
                      <span className="package-radio">
                        {selectedPackage === item.id ? "✓" : ""}
                      </span>

                      <span className="package-information">
                        <strong>{item.name}</strong>
                        <small>{item.description}</small>
                      </span>

                      <span className="package-price">
                        KSh {item.price}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="quantity-field">
                  <label htmlFor="quantity">Quantity</label>

                  <div className="quantity-control">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity(Math.max(1, quantity - 1))
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{quantity}</span>

                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
              </section>

              <section className="order-form-card">
                <div className="order-card-heading">
                  <span>02</span>

                  <div>
                    <h2>Pickup details</h2>
                    <p>Tell us where and when to collect your laundry.</p>
                  </div>
                </div>

                <div className="service-options">
                  <label
                    className={`service-option ${
                      serviceType === "pickup" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="serviceType"
                      value="pickup"
                      checked={serviceType === "pickup"}
                      onChange={(event) =>
                        setServiceType(event.target.value)
                      }
                    />

                    <span>
                      <strong>Pickup & Delivery</strong>
                      <small>
                        We collect and return your laundry.
                      </small>
                    </span>
                  </label>

                  <label
                    className={`service-option ${
                      serviceType === "dropoff" ? "selected" : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="serviceType"
                      value="dropoff"
                      checked={serviceType === "dropoff"}
                      onChange={(event) =>
                        setServiceType(event.target.value)
                      }
                    />

                    <span>
                      <strong>Drop-off</strong>
                      <small>
                        Bring your laundry to our collection point.
                      </small>
                    </span>
                  </label>
                </div>

                <div className="form-grid">
                  <div className="form-field full-width">
                    <label htmlFor="location">
                      Campus location
                    </label>

                    <select
                      id="location"
                      value={location}
                      onChange={(event) =>
                        setLocation(event.target.value)
                      }
                      required
                    >
                      <option value="">
                        Select your campus location
                      </option>
                      <option value="main-gate">Main Gate</option>
                      <option value="student-centre">
                        Student Centre
                      </option>
                      <option value="hostel-area">
                        Hostel Area
                      </option>
                      <option value="library">
                        Library Area
                      </option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="hostel">Hostel</label>

                    <input
                      id="hostel"
                      type="text"
                      placeholder="e.g. Hostel A"
                      value={hostel}
                      onChange={(event) =>
                        setHostel(event.target.value)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="roomNumber">Room number</label>

                    <input
                      id="roomNumber"
                      type="text"
                      placeholder="e.g. A-204"
                      value={roomNumber}
                      onChange={(event) =>
                        setRoomNumber(event.target.value)
                      }
                    />
                  </div>

                  <div className="form-field full-width">
                    <label htmlFor="pickupTime">
                      Preferred pickup time
                    </label>

                    <input
                      id="pickupTime"
                      type="datetime-local"
                      value={pickupTime}
                      onChange={(event) =>
                        setPickupTime(event.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <button
                  type="button"
                  className="location-button"
                  onClick={() =>
                    alert(
                      "GPS location will be connected here."
                    )
                  }
                >
                  <span>⌖</span>
                  Use my current location
                </button>
              </section>

              <section className="order-form-card">
                <div className="order-card-heading">
                  <span>03</span>

                  <div>
                    <h2>Additional notes</h2>
                    <p>
                      Add anything our laundry team should know.
                    </p>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="notes">Customer notes</label>

                  <textarea
                    id="notes"
                    rows="5"
                    placeholder="e.g. Please handle the white shirts separately..."
                    value={notes}
                    onChange={(event) =>
                      setNotes(event.target.value)
                    }
                  />
                </div>
              </section>
            </div>

            <aside className="order-summary">
              <div className="order-summary-inner">
                <span className="summary-label">
                  ORDER SUMMARY
                </span>

                <h2>Your laundry</h2>

                <div className="summary-package">
                  <div>
                    <strong>{selectedPackageData.name}</strong>
                    <span>
                      KSh {selectedPackageData.price} × {quantity}
                    </span>
                  </div>

                  <strong>KSh {total}</strong>
                </div>

                <div className="summary-divider" />

                <div className="summary-row">
                  <span>Service</span>
                  <span>
                    {serviceType === "pickup"
                      ? "Pickup & Delivery"
                      : "Drop-off"}
                  </span>
                </div>

                <div className="summary-row">
                  <span>Pickup location</span>
                  <span>
                    {location || "Not selected"}
                  </span>
                </div>

                <div className="summary-divider" />

                <div className="summary-total">
                  <span>Total</span>
                  <strong>KSh {total}</strong>
                </div>

                <button
                  type="submit"
                  className="place-order-button"
                >
                  Continue to Payment
                  <span>→</span>
                </button>

                <p className="summary-note">
                  You will review your order before making the
                  M-Pesa payment.
                </p>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </main>
  );
}

export default NewOrder;
