import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  CheckCircle2,
} from "lucide-react";

export default function ContactSection() {
  const formRef = useRef(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setErrorMessage("");

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setSubmitSuccess(true);
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setErrorMessage("Failed to submit requirement. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <p className="uppercase tracking-[3px] text-blue-300 text-sm font-semibold mb-3">
              Contact Us
            </p>

            <h2 className="text-4xl font-black mb-5">
              Request Manpower for Your Business
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
              Share your staffing requirement and our team will get back to you
              with availability, deployment details, and exact pricing.
            </p>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 mb-8">
              <p className="text-sm text-blue-200 font-semibold mb-2">
                Fast response for urgent staffing needs
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                For immediate deployment requirements, call or message us on
                WhatsApp for faster coordination.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700/20 text-blue-300">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Phone</p>
                  <a
                    href="tel:+916366980678"
                    className="text-gray-300 hover:text-white transition"
                  >
                    +91 63669 80678
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700/20 text-blue-300">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <a
                    href="mailto:info@gosaservices.in"
                    className="text-gray-300 hover:text-white transition"
                  >
                    info@gosaservices.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700/20 text-blue-300">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Location</p>
                  <p className="text-gray-300">Bangalore, Karnataka</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700/20 text-blue-300">
                  <Clock3 size={20} />
                </div>
                <div>
                  <p className="font-semibold text-white">Working Hours</p>
                  <p className="text-gray-300">
                    Monday - Saturday, 9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white text-gray-900 rounded-3xl p-8 shadow-2xl">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[2px] text-blue-700 font-semibold mb-2">
                Staffing Requirement Form
              </p>
              <h3 className="text-2xl font-bold mb-2">Get an Exact Quote</h3>
              <p className="text-gray-600">
                Fill in your requirement details and our team will contact you shortly.
              </p>
            </div>

            {submitSuccess && (
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
                <CheckCircle2 size={20} className="mt-0.5" />
                <div>
                  <p className="font-semibold">Submitted successfully.</p>
                  <p className="text-sm">
                    Your requirement has been sent. Our team will contact you shortly.
                  </p>
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="company_name"
                  placeholder="Company Name"
                  required
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
                <input
                  type="text"
                  name="contact_person"
                  placeholder="Contact Person"
                  required
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
                <input
                  type="email"
                  name="reply_to"
                  placeholder="Email Address"
                  required
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="deployment_location"
                  placeholder="Deployment Location"
                  required
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
                <select
                  name="staff_type"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option value="" disabled>
                    Type of Staff Required
                  </option>
                  <option>Housekeeping Staff</option>
                  <option>Security Personnel</option>
                  <option>Kitchen Staff</option>
                  <option>Office Boy / Pantry Staff</option>
                  <option>Helper / General Worker</option>
                  <option>Receptionist / Front Desk</option>
                  <option>Driver</option>
                  <option>Warehouse Staff</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="number"
                  min="1"
                  name="staff_count"
                  placeholder="Number of Staff"
                  required
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
                <select
                  name="shift_requirement"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option value="" disabled>
                    Shift Requirement
                  </option>
                  <option>General Shift</option>
                  <option>Night Shift</option>
                  <option>12 Hour Shift</option>
                  <option>24/7 Rotation</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <select
                  name="experience_level"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option value="" disabled>
                    Experience Level
                  </option>
                  <option>Fresher</option>
                  <option>Semi-skilled</option>
                  <option>Experienced</option>
                </select>

                <input
                  type="date"
                  name="start_date"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <textarea
                rows="5"
                name="message"
                placeholder="Additional Requirement Details"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
              ></textarea>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 text-white py-3 font-semibold hover:bg-blue-800 transition disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </form>

            <p className="text-xs text-gray-500 mt-4 leading-relaxed">
              By submitting this form, you allow our team to contact you regarding
              staffing availability, pricing, and deployment coordination.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}