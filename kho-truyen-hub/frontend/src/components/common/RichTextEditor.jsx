import { useEffect, useRef, useState } from 'react';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';

/**
 * RichTextEditor - Component soạn thảo WYSIWYG chuyên nghiệp sử dụng Quill v2.
 * Hỗ trợ giao diện toolbar 2 hàng tuỳ biến theo đặc tả và ảnh mẫu của bạn.
 * 
 * Props:
 * - value: string (Nội dung HTML của editor)
 * - onChange: function (Hàm callback nhận HTML mới khi thay đổi)
 * - placeholder: string
 */
const RichTextEditor = ({ value, onChange, placeholder = 'Bắt đầu viết nội dung...' }) => {
  const editorRef = useRef(null);
  const toolbarRef = useRef(null);
  const quillInstance = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showToolbar, setShowToolbar] = useState(true);

  // Tạo ID ngẫu nhiên để tránh xung đột khi có nhiều editor trên một trang
  const [editorId] = useState(() => `editor-${Math.random().toString(36).substr(2, 9)}`);
  const [toolbarId] = useState(() => `toolbar-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    if (!editorRef.current || quillInstance.current) return;

    // Cấu hình Quill
    const quill = new Quill(editorRef.current, {
      theme: 'snow',
      modules: {
        toolbar: `#${toolbarId}`,
        history: {
          delay: 2000,
          maxStack: 500,
          userOnly: true
        }
      },
      placeholder: placeholder
    });

    quillInstance.current = quill;

    // Set nội dung ban đầu
    if (value) {
      quill.clipboard.dangerouslyPasteHTML(value);
    }

    // Lắng nghe sự kiện thay đổi nội dung
    quill.on('text-change', () => {
      const html = editorRef.current.querySelector('.ql-editor').innerHTML;
      // Tránh lặp vô hạn khi HTML trống
      if (html === '<p><br></p>') {
        onChange('');
      } else {
        onChange(html);
      }
    });

    // Custom handlers cho các nút không phải mặc định của Quill
    // 1. Undo / Redo
    const undoBtn = toolbarRef.current?.querySelector('.custom-undo');
    const redoBtn = toolbarRef.current?.querySelector('.custom-redo');
    
    const handleUndo = () => quill.history.undo();
    const handleRedo = () => quill.history.redo();

    undoBtn?.addEventListener('click', handleUndo);
    redoBtn?.addEventListener('click', handleRedo);

    // 2. Chèn bảng (Table)
    const tableBtn = toolbarRef.current?.querySelector('.custom-table');
    const handleInsertTable = () => {
      const rows = prompt('Nhập số dòng:', '3');
      const cols = prompt('Nhập số cột:', '3');
      if (rows && cols) {
        // Quill v2 có hỗ trợ định dạng bảng cơ bản
        // Ta tạo bảng bằng HTML thuần chèn vào editor
        let tableHtml = '<table style="width: 100%; border-collapse: collapse; border: 1px solid #ccc; margin: 10px 0;"><tbody>';
        for (let i = 0; i < parseInt(rows); i++) {
          tableHtml += '<tr>';
          for (let j = 0; j < parseInt(cols); j++) {
            tableHtml += '<td style="border: 1px solid #ccc; padding: 8px; min-height: 20px;">&nbsp;</td>';
          }
          tableHtml += '</tr>';
        }
        tableHtml += '</tbody></table><p><br></p>';
        
        const range = quill.getSelection(true);
        quill.clipboard.dangerouslyPasteHTML(range.index, tableHtml);
      }
    };
    tableBtn?.addEventListener('click', handleInsertTable);

    // 3. Paste plain text handler
    const pasteTextBtn = toolbarRef.current?.querySelector('.custom-paste-text');
    const handlePastePlain = async () => {
      try {
        const text = await navigator.clipboard.readText();
        const range = quill.getSelection(true);
        quill.insertText(range.index, text);
      } catch (err) {
        alert('Không thể đọc dữ liệu từ clipboard. Hãy dùng Ctrl+Shift+V');
      }
    };
    pasteTextBtn?.addEventListener('click', handlePastePlain);

    // 4. Special Character
    const omegaBtn = toolbarRef.current?.querySelector('.custom-omega');
    const handleSpecialChar = () => {
      const chars = ['Ω', 'μ', 'π', 'θ', 'λ', 'α', 'β', 'γ', 'δ', 'ε', '±', '≠', '≤', '≥', '≈', '∞', '√', '→', '⇒', '↔', '©', '®', '™'];
      const char = prompt(`Chọn ký tự đặc biệt để chèn:\n${chars.join('  ')}`, 'Ω');
      if (char && chars.includes(char)) {
        const range = quill.getSelection(true);
        quill.insertText(range.index, char);
      }
    };
    omegaBtn?.addEventListener('click', handleSpecialChar);

    // 5. Help Dialog
    const helpBtn = toolbarRef.current?.querySelector('.custom-help');
    const handleHelp = () => {
      alert('Trình soạn thảo văn bản chuyên nghiệp Kho Truyện Hub.\nHỗ trợ các phím tắt:\n- Ctrl+B: In đậm\n- Ctrl+I: In nghiêng\n- Ctrl+U: Gạch chân\n- Ctrl+Z: Hoàn tác\n- Ctrl+Y: Làm lại');
    };
    helpBtn?.addEventListener('click', handleHelp);

    // Cleanup khi component bị hủy
    return () => {
      undoBtn?.removeEventListener('click', handleUndo);
      redoBtn?.removeEventListener('click', handleRedo);
      tableBtn?.removeEventListener('click', handleInsertTable);
      pasteTextBtn?.removeEventListener('click', handlePastePlain);
      omegaBtn?.removeEventListener('click', handleSpecialChar);
      helpBtn?.removeEventListener('click', handleHelp);
      quillInstance.current = null;
    };
  }, []);

  // Sync value từ ngoài vào nếu có thay đổi bên ngoài
  useEffect(() => {
    if (quillInstance.current) {
      const currentHtml = editorRef.current.querySelector('.ql-editor').innerHTML;
      if (value !== currentHtml && value !== '<p><br></p>') {
        const selection = quillInstance.current.getSelection();
        quillInstance.current.clipboard.dangerouslyPasteHTML(value || '');
        if (selection) {
          quillInstance.current.setSelection(selection);
        }
      }
    }
  }, [value]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const toggleToolbar = () => {
    setShowToolbar(!showToolbar);
  };

  return (
    <div className={`border border-gray-200 rounded-xl overflow-hidden bg-white transition-all duration-300 flex flex-col ${
      isFullscreen ? 'fixed inset-0 z-[9999] w-screen h-screen' : 'w-full shadow-sm'
    }`}>
      {/* 2-Row Toolbar Container */}
      <div 
        ref={toolbarRef} 
        id={toolbarId} 
        className={`border-b border-gray-200 bg-gray-50/50 p-2 space-y-1.5 transition-all duration-200 text-gray-700 ${
          showToolbar ? 'block' : 'hidden'
        }`}
      >
        {/* Hàng 1 */}
        <div className="flex flex-wrap items-center gap-1">
          {/* Dropdown Định dạng Đoạn */}
          <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden h-[34px] px-1">
            <select className="ql-header text-sm text-gray-700 outline-none cursor-pointer bg-transparent py-1 pr-4 font-semibold" defaultValue="">
              <option value="1">Tiêu đề 1</option>
              <option value="2">Tiêu đề 2</option>
              <option value="3">Tiêu đề 3</option>
              <option value="4">Tiêu đề 4</option>
              <option value="" selected>Đoạn</option>
            </select>
          </div>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* In đậm / In nghiêng */}
          <button className="ql-bold w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center font-bold text-gray-700" title="In đậm (Ctrl+B)">B</button>
          <button className="ql-italic w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center italic text-gray-700" title="In nghiêng (Ctrl+I)">I</button>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* Lists */}
          <button className="ql-list w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" value="bullet" title="Danh sách chấm tròn">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16M4 6h.01M4 12h.01M4 18h.01"></path></svg>
          </button>
          <button className="ql-list w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" value="ordered" title="Danh sách số">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 6h13M7 12h13M7 18h13M3 6h.01M3 12h.01M3 18h.01"></path></svg>
          </button>

          {/* Blockquote */}
          <button className="ql-blockquote w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700 font-serif font-black text-lg" title="Trích dẫn">“</button>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* Căn lề */}
          <button className="ql-align w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" value="" title="Căn lề trái">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h10M4 18h14"></path></svg>
          </button>
          <button className="ql-align w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" value="center" title="Căn giữa">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M7 12h10M6 18h12"></path></svg>
          </button>
          <button className="ql-align w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" value="right" title="Căn lề phải">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M10 12h10M6 18h14"></path></svg>
          </button>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* Chèn Link */}
          <button className="ql-link w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" title="Chèn liên kết">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
          </button>

          {/* Table (Bảng) */}
          <button type="button" className="custom-table w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" title="Chèn bảng">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </button>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* Fullscreen (Toàn màn hình) */}
          <button type="button" onClick={toggleFullscreen} className="w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" title="Toàn màn hình">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 8V4h4m12 0h-4v4M4 16v4h4m12-4v4h-4"></path></svg>
          </button>

          {/* Nút ẩn hiện nâng cao (Toolbar toggle) */}
          <button type="button" onClick={toggleToolbar} className="ml-auto w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700 bg-gray-200/50" title="Ẩn/hiện thanh công cụ">
            ⌨️
          </button>
        </div>

        {/* Hàng 2 */}
        <div className="flex flex-wrap items-center gap-1 pt-1.5 border-t border-gray-200/60">
          {/* Gạch ngang */}
          <button className="ql-strike w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700 text-sm font-semibold" title="Gạch ngang">
            <s>S</s>
          </button>

          {/* Dòng kẻ ngang */}
          <button className="ql-divider w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" title="Đường kẻ ngang">
            ➖
          </button>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* Màu chữ (Color) */}
          <div className="relative flex items-center rounded-lg hover:bg-gray-200 p-1">
            <select className="ql-color w-8 h-8 outline-none cursor-pointer text-xs" title="Màu chữ"></select>
          </div>

          {/* Màu nền (Background Color) */}
          <div className="relative flex items-center rounded-lg hover:bg-gray-200 p-1">
            <select className="ql-background w-8 h-8 outline-none cursor-pointer text-xs" title="Màu nền"></select>
          </div>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* Dán văn bản thuần */}
          <button type="button" className="custom-paste-text w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" title="Dán văn bản thuần">
            📋
          </button>

          {/* Xoá định dạng (Eraser) */}
          <button className="ql-clean w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700 text-sm" title="Xóa toàn bộ định dạng">
            🧼
          </button>

          {/* Ký tự đặc biệt (Omega) */}
          <button type="button" className="custom-omega w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold" title="Ký tự đặc biệt">
            Ω
          </button>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* Thụt lề */}
          <button className="ql-indent w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" value="-1" title="Giảm thụt lề">
            ⇦
          </button>
          <button className="ql-indent w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700" value="+1" title="Tăng thụt lề">
            ⇨
          </button>

          <span className="w-px h-6 bg-gray-200 mx-1"></span>

          {/* Undo / Redo */}
          <button type="button" className="custom-undo w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-sm" title="Hoàn tác (Ctrl+Z)">↩</button>
          <button type="button" className="custom-redo w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-sm" title="Làm lại (Ctrl+Y)">↪</button>

          {/* Trợ giúp */}
          <button type="button" className="custom-help w-8 h-8 rounded-lg hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-sm ml-auto" title="Trợ giúp">❓</button>
        </div>
      </div>

      {/* Editor Area */}
      <div 
        id={editorId} 
        ref={editorRef} 
        className="flex-1 overflow-y-auto outline-none"
        style={{ 
          minHeight: isFullscreen ? 'calc(100vh - 100px)' : '350px',
          maxHeight: isFullscreen ? 'calc(100vh - 100px)' : '550px' 
        }}
      ></div>

      {/* Nút hiển thị lại toolbar nếu bị ẩn */}
      {!showToolbar && (
        <button 
          type="button" 
          onClick={toggleToolbar} 
          className="absolute top-2 right-2 z-10 w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 shadow flex items-center justify-center"
          title="Hiện thanh công cụ"
        >
          ⚙️
        </button>
      )}
    </div>
  );
};

export default RichTextEditor;
