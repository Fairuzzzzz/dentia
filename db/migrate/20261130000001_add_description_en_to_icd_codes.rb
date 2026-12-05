class AddDescriptionEnToIcdCodes < ActiveRecord::Migration[8.1]
  def change
    add_column :icd_codes, :description_en, :text
  end
end
