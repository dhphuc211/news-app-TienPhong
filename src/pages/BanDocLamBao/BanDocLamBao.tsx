
import {useState, type ChangeEvent, type FormEvent} from 'react';
import {Link, useNavigate, useSearchParams} from 'react-router-dom';
import {FEEDS} from '../../api/feeds';
import {toInterRoute} from '../../api/articleService';
import {createReaderArticle, deleteReaderArticle, getReaderArticle, getReaderArticleBySlug, updateReaderArticle, type ReaderArticle} from '../../api/readerArticleService';
import scss from './BanDocLamBao.module.scss';

const feed = Object.entries(FEEDS);
const DEFAULT = feed[0]?.[0]||'xa-hoi';
const AUTHOR_FIELD = [{name:'fullName',label:'Họ tên',type:'text',placeholder:'Nhập họ tên',required:true},
    {name:'email', label: 'Email', type:'email',placeholder: 'Nhập email', required: true},
    {name:'phone', label: 'Số điện thoại', type: 'tel', placeholder: 'Nhập số di động', required: true},
    {name:'penName', label: 'Bút danh', type:'text', placeholder: 'Nhập bút danh', hint: 'Đây sẽ là tên hiển thị của bạn trong bài viết'},
    {name: 'socialLink', label:'Tài khoản mạng xã hội', type: 'text', placeholder: 'Link tài khoản mạng xã hội của bạn'}
] as const;
//một form rỗng để người dùng nhập thong tin
const createEmptyForm = (post?:ReaderArticle) => ({
    fullName:'',
    email:'',
    phone: '',
    penName:'',
    socialLink: '',
    editorName: '',
    editNote: '',
    categorySlug: post?.categorySlug||DEFAULT,
    title: post?.title||'',
    sapo: post?.sapo|| '',
    thumbnail: post?.thumbnail|| '',
    rawContent: post?.rawContent|| '',
    tagsInput: post?.tags.join(', ') ||'',
})

export default function BanDocLamBao() {
    const navigate = useNavigate();
    const [searchParams,setSearchParams] = useSearchParams();
    const initialPost =searchParams.get('edit')?getReaderArticleBySlug(searchParams.get('edit')!):undefined;
    const [article, setArticle] = useState<ReaderArticle[]>(getReaderArticle);
    const [editSlug, setEditSlug] = useState<string |null>(initialPost?.slug||null);
    const [form, setForm] = useState(()=>createEmptyForm(initialPost));
    const [message, setMessage] = useState('');

    const handleChange = (event:ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=> {
        const {name,value} = event.target;
        setForm((prev)=>({...prev,[name]:value}));
    }
    const resetForm=()=>{
        setEditSlug(null);
        setSearchParams({});
        setForm(createEmptyForm());
    };
    const handleStartEdit =(post:ReaderArticle)=>{
        setEditSlug(post.slug);
        setForm(createEmptyForm(post));
        setMessage('');
        window.scrollTo({top:0,behavior:'smooth'});

    }
    const handleUpload =(event:ChangeEvent<HTMLInputElement>)=> {
        const file = event.target.files?.[0];// upload ảnh dưới 2MB để lưu trữ okee hơn
        const reader = new FileReader();
        if(!file){
            return;
        }
        if(file.size>2*1024*1024){
            return alert('Chọn ảnh dưới 2MB');
        }
        reader.onload=()=>{
            if(typeof reader.result === 'string'){
                setForm((prev)=>({...prev, thumbnail: reader.result as string}));
            }
        };
        reader.readAsDataURL(file);

    };
    const handleSubmit =(event:FormEvent)=> {
        event.preventDefault();
        const categoryName =FEEDS[form.categorySlug]?.title||'Bạn đọc';
        const tags =form.tagsInput.split(',').map((t)=>t.trim()).filter(Boolean);
        const articlePayload = {categorySlug: form.categorySlug,
            categoryName,
            title: form.title,
            sapo: form.sapo,
            thumbnail: form.thumbnail,
            rawContent: form.rawContent,
            tags,
        };
        if(editSlug){//submit thành công
            if(updateReaderArticle(editSlug,articlePayload,form.editorName,form.editNote)){
                setArticle(getReaderArticle());
                setMessage('Đã cập nhật bản chỉnh sửa và lưu vào lịch sử');
                resetForm();

            }
            return;
        }
        const created = createReaderArticle({
            ...articlePayload,
            fullName: form.fullName,
            email: form.email,
            phone: form.phone,
            penName: form.penName,
            socialLink: form.socialLink
        });
        setArticle(getReaderArticle());
        resetForm();
        navigate(toInterRoute(created.slug));

    }
    const handleDelete =(slug:string)=> {
        if(!window.confirm('Bạn có chắc muốn xóa bài viết này?')){
            return;
        }
        deleteReaderArticle(slug);
        setArticle(getReaderArticle());
        if(editSlug===slug){
            resetForm();
        }
    }

    return (
        <section className={scss.page}>
            <div className={scss.banner}>
                <h1>BẠN ĐỌC LÀM BÁO</h1>
                <p>Gửi bài viết chia sẻ góc nhìn và cùng cộng đồng hoàn thiện nội dung</p>
            </div>
            <form className={scss.form_card} onSubmit={handleSubmit}>
                {message&&<div className={scss.alert_success}>{message}</div>}
                {editSlug?(<>
                    <div className={scss.edit_banner}>
                        <strong>Mọi người cùng sửa bài</strong>
                        <button type="button" onClick={resetForm}>Viết bài mới</button>
                    </div>
                    <h2 className={scss.section_title}>THÔNG TIN NGƯỜI CHỈNH SỬA</h2>
                    <div className={scss.field}>
                        <label>Tên người sửa <span>*</span></label>
                        <input type="text" name="editorName" required placeholder="Nhập tên của bạn để ghi nhận đóng góp" value={form.editorName} onChange={handleChange}></input>
                    </div>
                    <div className={scss.field}>
                        <label>Ghi chú nội dung đã sửa</label>
                        <input type="text" name="editNote" required placeholder="Bổ sung thông tin" value={form.editNote} onChange={handleChange}></input>
                    </div>

                </>):(<>
                    <h2 className={scss.section_title}>THÔNG TIN CÁ NHÂN</h2>
                        {AUTHOR_FIELD.map((field)=>(
                            <div key={field.name} className={scss.field}>
                                <label>{field.label} {'required' in field && field.required&&<span>*</span>}</label>
                                <input type={field.type} placeholder={field.placeholder} name={field.name} value={form[field.name]} onChange={handleChange}></input>
                            </div>
                        ))}

                    </>
                )}
                <h2 className={scss.section_title}>NỘI DUNG BÀI VIẾT</h2>
                <div className={scss.field}>
                    <label>Chuyên mục <span>*</span></label>
                    <select name="categorySlug" onChange={handleChange} value={form.categorySlug}>
                        {feed.map(([key,f])=>(
                            <option key={key} value={key}>{f.title}</option>
                        ))}
                    </select>
                </div>
                <div className={scss.field}>
                    <label>Tiêu đề bài viết <span>*</span></label>
                    <input type="text" name="title" required placeholder="Nhập tiêu đề bài báo" value={form.title} onChange={handleChange}></input>
                </div>
                <div className={scss.field}>
                    <label>Tóm tắt <span>*</span></label>
                    <textarea rows={3} name="sapo" required placeholder="Nhập đoạn tóm tắt nội dung chính" value={form.sapo} onChange={handleChange}></textarea>
                </div>
                <div className={scss.field}>
                    <label>Ảnh minh họa</label>
                    <input type="text" name="thumbnail" value={form.thumbnail} className={scss.file_input_name} onChange={handleChange}></input>
                    <input type="file" accept="image/*" onChange={handleUpload} className={scss.file_input}></input>
                    {form.thumbnail&&<img src={form.thumbnail} alt="Xem trước" className={scss.preview_img}/>}
                </div>
                <div className={scss.field}>
                    <label>Nội dung chi tiết <span>*</span></label>
                    <small className={scss.hint}>Bắt đầu bằng <strong>## </strong> để tạo tiêu đề mục con trong bài viết</small>
                    <textarea rows={8} name="rawContent" required placeholder="Nhập nội dung bài viết" value={form.rawContent} onChange={handleChange}></textarea>
                </div>
                <div className={scss.field}>
                    <label>Từ khóa</label>
                    <input type="text" name="tagsInput" placeholder="Ví dụ: Sinh viên, Công nghệ, Đời sống" value={form.tagsInput} onChange={handleChange}></input>
                </div>
                <button type={'submit'} className={scss.submit_btn}>
                    <i className="fa-solid fa-paper-plane"></i>{editSlug?'Lưu bài viết':'Gửi bài viết'}
                </button>

            </form>

            <div className={scss.community_section}>
                <h2>BÀI VIẾT BẠN ĐỌC ĐÃ GỬI ({article.length})</h2>
                {article.length===0?(<p className={scss.empty}>
                    Chưa có bài viết nào.
                </p>):(
                    <div className={scss.article_list}>
                        {article.map((item)=>(
                            <article key={item.slug} className={scss.article_card}>
                                {item.thumbnail&&(
                                    <Link to={toInterRoute(item.slug)} className={scss.thumb}>
                                        <div className={scss.img_container}>
                                            <span className={scss.cat_badge}>{item.category}</span>
                                            <img src={item.thumbnail} alt={item.title}></img>
                                        </div>
                                    </Link>
                                )}
                                <div className={scss.card_body}>
                                    <h3><Link to={toInterRoute(item.slug)} title={item.title}>{item.title}</Link></h3>
                                    <p className={scss.sapo_preview}>{item.sapo}</p>
                                    <div className={scss.meta}>
                                        <span title={item.author}><i className="fa-solid fa-user"></i>: <strong>{item.author}</strong></span>
                                        <span><i className="fa-solid fa-calendar-days"></i>: {item.pubDate}</span>
                                    </div>
                                    {item.editHistory.length>0&&(
                                        <div className={scss.edit_history}>
                                            <span><i class="fa-solid fa-clock"></i> Lịch sử cùng sửa</span>
                                            <ul>
                                                {item.editHistory.map((log,i)=>(
                                                    <li key={i}><strong>{log.editName}</strong> ({log.editAt}): {log.note}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    <div className={scss.actions}>
                                        <Link to={toInterRoute(item.slug)} className={scss.btn_view}><i className="fa-brands fa-readme"></i> Đọc bài báo</Link>
                                        <div>
                                            <button title="Cùng sửa bài" type="button" className={scss.btn_edit} onClick={()=>handleStartEdit(item)}><i className="fa-solid fa-pen-to-square"></i></button>
                                            <button title='Xóa' type="button" className={scss.btn_delete} onClick={()=>handleDelete(item.slug)}><i className="fa-solid fa-trash"></i></button>
                                        </div>
                                    </div>
                                </div>

                            </article>
                        ))}
                    </div>
                )}
            </div>

        </section>
    )
}
