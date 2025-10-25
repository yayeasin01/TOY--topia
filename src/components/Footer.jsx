export default function Footer(){
  return (
    <footer className="mt-12 border-t">
      <div className="container mx-auto py-10 grid md:grid-cols-3 gap-6 px-3">
        <div>
          <h3 className="font-bold text-lg">ToyTopia</h3>
          <p className="text-sm opacity-70">A vibrant marketplace for local kids' toys.</p>
        </div>
        <div>
          <h4 className="font-semibold">Links</h4>
          <ul className="space-y-1 text-sm">
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li className="flex gap-3"><a href="#">Facebook</a><a href="#">Instagram</a><a href="#">X</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="text-sm">support@toytopia.local</p>
        </div>
      </div>
      <div className="text-center text-xs py-3 border-t">© {new Date().getFullYear()} ToyTopia. All rights reserved.</div>
    </footer>
  );
}
