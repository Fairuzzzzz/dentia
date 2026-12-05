class FixPatientNikAndTreatmentCodeIndexes < ActiveRecord::Migration[8.1]
  # NIK and treatment code are unique per user in the models, and blank NIKs are
  # allowed. The old global unique indexes rejected the second patient created
  # without a NIK, raising ActiveRecord::RecordNotUnique (HTTP 500) instead of
  # letting the model handle it.
  def up
    remove_index :patients, name: "index_patients_on_nik", if_exists: true
    add_index :patients, [ :user_id, :nik ],
      unique: true,
      where: "nik IS NOT NULL AND nik <> ''",
      name: "index_patients_on_user_id_and_nik",
      if_not_exists: true

    remove_index :treatment_catalogs, name: "index_treatment_catalogs_on_code", if_exists: true
    add_index :treatment_catalogs, [ :user_id, :code ],
      unique: true,
      where: "code IS NOT NULL AND code <> ''",
      name: "index_treatment_catalogs_on_user_id_and_code",
      if_not_exists: true
  end

  def down
    remove_index :patients, name: "index_patients_on_user_id_and_nik", if_exists: true
    add_index :patients, :nik, unique: true, name: "index_patients_on_nik", if_not_exists: true

    remove_index :treatment_catalogs, name: "index_treatment_catalogs_on_user_id_and_code", if_exists: true
    add_index :treatment_catalogs, :code, unique: true, name: "index_treatment_catalogs_on_code", if_not_exists: true
  end
end
