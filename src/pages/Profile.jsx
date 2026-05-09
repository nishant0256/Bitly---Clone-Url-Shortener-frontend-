const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">

        <h1 className="text-4xl font-bold mb-8 text-center">
          Profile
        </h1>

        <div className="space-y-5">

          <div>

            <p className="text-gray-500">
              Name
            </p>

            <h2 className="text-xl font-semibold">
              Nishant Kumar
            </h2>

          </div>

          <div>

            <p className="text-gray-500">
              Email
            </p>

            <h2 className="text-xl font-semibold">
              nishant@gmail.com
            </h2>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;