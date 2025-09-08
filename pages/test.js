export default function TestPage() {
  return (
    <div style={{
      padding: '40px',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>测试页面</h1>
      <p>如果你能看到这个页面，说明服务器正常运行</p>
      <p>
        <a href="/preview" style={{
          color: '#3b82f6',
          textDecoration: 'underline'
        }}>
          点击这里查看导航栏设计预览
        </a>
      </p>
      <p>
        <a href="/" style={{
          color: '#3b82f6',
          textDecoration: 'underline'
        }}>
          返回主页
        </a>
      </p>
    </div>
  );
}