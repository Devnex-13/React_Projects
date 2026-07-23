const Clock = () => {

  let time = new Date();

  return (
    <div>
      <p>This is current time: {time.toLocaleDateString()} - {time.toLocaleTimeString()}</p>
    </div>
  )
}

export default Clock