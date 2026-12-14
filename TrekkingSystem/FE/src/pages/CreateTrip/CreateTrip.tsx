import React, { useState } from 'react';
import './CreateTrip.css';
import { Link } from 'react-router-dom';

const CreateTrip = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    category: '',
    description: '',
    startDate: '',
    endDate: '',
    maxMembers: '',
    budget: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="create-trip-wrapper">
      {/* HEADER / PROGRESS */}
      <header className="create-trip-header">
        <div className="progress-container">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <span className="step-num">01</span>
            <span className="step-label">Thông tin</span>
          </div>
          <div className="progress-line"></div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <span className="step-num">02</span>
            <span className="step-label">Thời gian</span>
          </div>
          <div className="progress-line"></div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <span className="step-num">03</span>
            <span className="step-label">Xác nhận</span>
          </div>
        </div>
      </header>

      {/* FORM CONTENT */}
      <main className="create-trip-content">
        {step === 1 && (
          <div className="step-panel animate-fade-in">
            <h1 className="step-heading">Chuyến đi của bạn</h1>
            <p className="step-subheading">Hãy bắt đầu bằng việc đặt tên và chọn địa điểm cho cuộc hành trình.</p>
            
            <div className="ds-form-group">
              <label>Tên chuyến đi</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="ds-input" placeholder="Ví dụ: Săn mây Tà Xùa cuối tuần" />
            </div>
            
            <div className="ds-form-group">
              <label>Địa điểm</label>
              <select name="location" value={formData.location} onChange={handleChange} className="ds-select">
                <option value="">Chọn địa điểm</option>
                <option value="Tà Xùa, Sơn La">Tà Xùa, Sơn La</option>
                <option value="Núi Bà Đen, Tây Ninh">Núi Bà Đen, Tây Ninh</option>
                <option value="Tà Năng - Phan Dũng, Lâm Đồng">Tà Năng - Phan Dũng, Lâm Đồng</option>
                <option value="Lảo Thẩn, Lào Cai">Lảo Thẩn, Lào Cai</option>
              </select>
            </div>
            
            <div className="ds-form-group">
              <label>Danh mục</label>
              <div className="category-options">
                {['Trekking', 'Cắm trại', 'Leo núi', 'Khám phá'].map(cat => (
                  <div 
                    key={cat} 
                    className={`cat-option ${formData.category === cat ? 'selected' : ''}`}
                    onClick={() => setFormData({...formData, category: cat})}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="ds-form-group">
              <label>Mô tả ngắn</label>
              <textarea name="description" value={formData.description} onChange={handleChange} className="ds-textarea" placeholder="Chia sẻ một chút về mục tiêu chuyến đi này..." rows={4}></textarea>
            </div>

            <div className="step-actions">
              <button className="ds-btn ds-btn-primary" onClick={nextStep}>Tiếp tục</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="step-panel animate-fade-in">
            <h1 className="step-heading">Khi nào và cùng bao nhiêu người?</h1>
            <p className="step-subheading">Thời gian cụ thể giúp bạn dễ dàng tìm kiếm những người bạn đồng hành phù hợp.</p>
            
            <div className="form-row">
              <div className="ds-form-group">
                <label>Ngày bắt đầu</label>
                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="ds-input" />
              </div>
              <div className="ds-form-group">
                <label>Ngày kết thúc</label>
                <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} className="ds-input" />
              </div>
            </div>
            
            <div className="ds-form-group">
              <label>Số thành viên tối đa</label>
              <input type="number" name="maxMembers" value={formData.maxMembers} onChange={handleChange} className="ds-input" placeholder="Ví dụ: 10" min="2" max="50" />
            </div>
            
            <div className="ds-form-group">
              <label>Ngân sách dự kiến (VNĐ / người)</label>
              <input type="text" name="budget" value={formData.budget} onChange={handleChange} className="ds-input" placeholder="Ví dụ: 1,500,000" />
            </div>

            <div className="step-actions">
              <button className="ds-btn ds-btn-outline" onClick={prevStep}>Quay lại</button>
              <button className="ds-btn ds-btn-primary" onClick={nextStep}>Xem lại thông tin</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="step-panel animate-fade-in">
            <h1 className="step-heading">Sẵn sàng khởi hành?</h1>
            <p className="step-subheading">Kiểm tra lại thông tin chuyến đi trước khi công bố để tìm kiếm bạn đồng hành.</p>
            
            <div className="preview-container">
              <div className="preview-header">
                <h2>{formData.title || 'Tên chuyến đi chưa đặt'}</h2>
                <span className="badge-preview">{formData.category || 'Chưa chọn danh mục'}</span>
              </div>
              
              <div className="preview-details">
                <div className="preview-item">
                  <span className="preview-label">Địa điểm</span>
                  <span className="preview-val">{formData.location || 'Chưa chọn'}</span>
                </div>
                <div className="preview-item">
                  <span className="preview-label">Thời gian</span>
                  <span className="preview-val">
                    {formData.startDate ? new Date(formData.startDate).toLocaleDateString('vi-VN') : '...'} - {formData.endDate ? new Date(formData.endDate).toLocaleDateString('vi-VN') : '...'}
                  </span>
                </div>
                <div className="preview-item">
                  <span className="preview-label">Số lượng</span>
                  <span className="preview-val">{formData.maxMembers || '0'} người</span>
                </div>
                <div className="preview-item">
                  <span className="preview-label">Ngân sách</span>
                  <span className="preview-val">{formData.budget ? `${formData.budget} VNĐ` : 'Chưa rõ'}</span>
                </div>
              </div>
              
              <div className="preview-desc">
                <span className="preview-label">Mô tả</span>
                <p>{formData.description || 'Chưa có mô tả.'}</p>
              </div>
            </div>

            <div className="step-actions">
              <button className="ds-btn ds-btn-outline" onClick={prevStep}>Chỉnh sửa</button>
              <Link to="/trips" className="ds-btn ds-btn-primary">Tạo chuyến đi</Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CreateTrip;
