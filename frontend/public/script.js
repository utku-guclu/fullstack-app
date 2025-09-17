document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const resultDiv = document.getElementById('result');
    const submitBtn = form.querySelector('.submit-btn');
    
    const API_URL = '/api/contacts';
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject') || 'No Subject',
            message: formData.get('message')
        };
        
        // Validate form
        if (!validateForm(data)) {
            return;
        }
        
        // Show loading state
        showLoading(true);
        hideResult();
        
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok) {
                showResult('success', 'Message sent successfully! / ข้อความถูกส่งเรียบร้อยแล้ว!');
                form.reset();
            } else {
                showResult('error', result.error || 'Failed to send message / ส่งข้อความไม่สำเร็จ');
            }
        } catch (error) {
            console.error('Error:', error);
            showResult('error', 'Network error. Please try again. / เกิดข้อผิดพลาดเครือข่าย โปรดลองใหม่อีกครั้ง');
        } finally {
            showLoading(false);
        }
    });
    
    function validateForm(data) {
        // Check required fields
        if (!data.name.trim()) {
            showResult('error', 'Name is required / กรุณากรอกชื่อ');
            return false;
        }
        
        if (!data.email.trim()) {
            showResult('error', 'Email is required / กรุณากรอกอีเมล');
            return false;
        }
        
        if (!data.message.trim()) {
            showResult('error', 'Message is required / กรุณากรอกข้อความ');
            return false;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showResult('error', 'Please enter a valid email / กรุณากรอกอีเมลที่ถูกต้อง');
            return false;
        }
        
        return true;
    }
    
    function showLoading(loading) {
        if (loading) {
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
        } else {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    }
    
    function showResult(type, message) {
        resultDiv.className = `result-message ${type}`;
        resultDiv.textContent = message;
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    function hideResult() {
        resultDiv.style.display = 'none';
    }
    
    // Add input event listeners for real-time validation feedback
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    nameInput.addEventListener('blur', function() {
        if (!this.value.trim()) {
            this.style.borderColor = '#ff5459';
        } else {
            this.style.borderColor = '#e1e1e1';
        }
    });
    
    emailInput.addEventListener('blur', function() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!this.value.trim() || !emailRegex.test(this.value)) {
            this.style.borderColor = '#ff5459';
        } else {
            this.style.borderColor = '#e1e1e1';
        }
    });
    
    messageInput.addEventListener('blur', function() {
        if (!this.value.trim()) {
            this.style.borderColor = '#ff5459';
        } else {
            this.style.borderColor = '#e1e1e1';
        }
    });
    
    // Clear error styling on focus
    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = '#667eea';
        });
    });
});
