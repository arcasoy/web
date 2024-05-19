interface IGroupLoader {
  data: any;
}

const GroupLoader = ({ data }: IGroupLoader): React.JSX.Element => {
  console.log(data);
  return <mesh></mesh>;
};

export default GroupLoader;
