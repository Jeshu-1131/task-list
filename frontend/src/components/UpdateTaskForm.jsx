// import React,{useState,useEffect} from 'react';
// import {Button,Dialog,DialogTitle,TextField} from '@mui/material';
// import CheckIcon from "@mui/icons-material/Check";
// import axios from "axios";
// import { API_URL } from '../../utils';

// const UpdateTaskForm = ({fetchTasks,isDialogOpen,setIsDialogOpen,task}) => {
//     const {id,completed}=task;
//     const [taskName,setTaskName]=useState(task.name);

//     const handleUpdateTaskName= async ()=>{
//         try{
//            await axios.put(API_URL,{
//             id,
//             name:taskName,
//             completed
//            }) 
//            await fetchTasks();
//            setTaskName('');
//         }catch(err){
//             console.log(err);
//         }
//     }

//     useEffect(() => {
//   if (isDialogOpen) {
//     setTaskName(task.name);
//   }
// }, [isDialogOpen, task.name]);

//   return (
//         <Dialog open={isDialogOpen}>
//             <DialogTitle>Edit Task</DialogTitle>
//             <div className='dialog'>
//                 <TextField
//                 size="small"
//                 label="Task"
//                 variant='outlined'
//                 onChange={(e)=>setTaskName(e.target.value)}
//                 />
//                 <Button
//   variant="contained"
//   onClick={async () => {
//     await handleUpdateTaskName();
//     setIsDialogOpen(false);
//   }}
// >
//   <CheckIcon />
// </Button>

//             </div>
//         </Dialog>
//   )
// }

// export default UpdateTaskForm;
import React, { useEffect, useState } from 'react';
import { Button, Dialog, DialogTitle, TextField } from '@mui/material';
import CheckIcon from "@mui/icons-material/Check";
import axios from "axios";
import { API_URL } from '../../utils';

const UpdateTaskForm = ({ fetchTasks, isDialogOpen, setIsDialogOpen, task }) => {
  const { id, completed } = task;
  const [taskName, setTaskName] = useState('');

  useEffect(() => {
    if (isDialogOpen) {
      setTaskName(task.name);
    }
  }, [isDialogOpen, task.name]);

  const handleUpdateTaskName = async () => {
    try {
      await axios.put(`${API_URL}/${id}`, {
        name: taskName,
        completed
      });
      await fetchTasks();
      setTaskName('');
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Dialog open={isDialogOpen}>
      <DialogTitle>Edit Task</DialogTitle>

      <div className="dialog">
        <TextField
          size="small"
          label="Task"
          variant="outlined"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={async () => {
            await handleUpdateTaskName();
            setIsDialogOpen(false);
          }}
        >
          <CheckIcon />
        </Button>
      </div>
    </Dialog>
  );
};

export default UpdateTaskForm;
