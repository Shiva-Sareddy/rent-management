import { useState } from "react";
import Button from "../ui/Button";

export default function TenantForm({ tenant, onSubmit, onCancel }) {
  const todayStr = () => new Date().toISOString().slice(0, 10)

  const [formData, setFormData] = useState(
    tenant
      ? {
          ...tenant,
          rent_day: tenant.rent_day || "",
          agreement_start_date: tenant.agreement_start_date ? tenant.agreement_start_date.slice(0, 10) : "",
          is_active: tenant.is_active !== false,
          vacated_on: tenant.vacated_on ? tenant.vacated_on.slice(0, 10) : "",
        }
      : {
          full_name: "",
          phone: "",
          aadhar_number: "",
          pan_number: "",
          family_details: "",
          house_number: "",
          monthly_rent: "",
          advance_amount: "",
          rent_day: "",
          agreement_start_date: "",
          rent_due_day: "",
          is_active: true,
          vacated_on: "",
        },
  );

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      rent_day: formData.rent_day ? Math.round(Number(formData.rent_day)) : null,
      is_active: formData.is_active,
      vacated_on: !formData.is_active ? (formData.vacated_on || todayStr()) : null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.full_name}
            onChange={(e) =>
              setFormData({ ...formData, full_name: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">Phone</label>
          <input
            type="tel"
            className="input-field"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            Aadhar Number
          </label>
          <input
            type="text"
            className="input-field"
            value={formData.aadhar_number || ""}
            onChange={(e) =>
              setFormData({ ...formData, aadhar_number: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            PAN Number
          </label>
          <input
            type="text"
            className="input-field"
            value={formData.pan_number || ""}
            onChange={(e) => setFormData({ ...formData, pan_number: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            House Number *
          </label>
          <input
            type="text"
            required
            className="input-field"
            value={formData.house_number}
            onChange={(e) =>
              setFormData({ ...formData, house_number: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            Monthly Rent *
          </label>
          <input
            type="number"
            required
            className="input-field"
            value={formData.monthly_rent}
            onChange={(e) =>
              setFormData({ ...formData, monthly_rent: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            Advance Amount
          </label>
          <input
            type="number"
            className="input-field"
            value={formData.advance_amount}
            onChange={(e) =>
              setFormData({ ...formData, advance_amount: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            Rent Day <span className="text-gray-400 text-xs font-normal">(day of month)</span>
          </label>
          <input
            type="number"
            min="1"
            max="31"
            className="input-field"
            value={formData.rent_day || ""}
            placeholder="e.g., 10"
            onChange={(e) =>
              setFormData({ ...formData, rent_day: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            Agreement Start Date
          </label>
          <input
            type="date"
            className="input-field"
            value={formData.agreement_start_date || ""}
            onChange={(e) =>
              setFormData({ ...formData, agreement_start_date: e.target.value })
            }
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">
            Grace Period (days)
          </label>
          <input
            type="number"
            min="0"
            className="input-field"
            value={formData.rent_due_day || ""}
            onChange={(e) =>
              setFormData({ ...formData, rent_due_day: e.target.value })
            }
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 ml-1">
          Family Details
        </label>
        <textarea
          className="input-field"
          rows="3"
          value={formData.family_details}
          onChange={(e) =>
            setFormData({ ...formData, family_details: e.target.value })
          }
        />
      </div>
      {/* Active / Inactive toggle */}
      <div className="border border-gray-200 dark:border-gray-600 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Tenant Status</p>
            <p className="text-xs text-gray-400 mt-0.5">{formData.is_active ? 'Currently occupying the house' : 'Vacated — house is free to reassign'}</p>
          </div>
          <button type="button"
            onClick={() => setFormData(f => ({ ...f, is_active: !f.is_active, vacated_on: !f.is_active ? '' : f.vacated_on }))}
            className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none ${
              formData.is_active ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}>
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
              formData.is_active ? 'translate-x-6' : 'translate-x-0'
            }`} />
          </button>
        </div>
        {!formData.is_active && (
          <div className="mt-3">
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Vacated On <span className="text-red-400">*</span></label>
            <input type="date" className="input-field"
              value={formData.vacated_on}
              onChange={e => setFormData(f => ({ ...f, vacated_on: e.target.value }))} />
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button type="submit" className="w-full sm:w-auto">
          Save
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          className="w-full sm:w-auto">
          Cancel
        </Button>
      </div>
    </form>
  );
}
