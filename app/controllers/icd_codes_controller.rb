class IcdCodesController < ApplicationController
  def search
    codes = IcdCode.search_by(params[:q]).order(:code).limit(10)
    render json: codes.map { |c| { code: c.code, description: c.description, description_en: c.description_en } }
  end
end
