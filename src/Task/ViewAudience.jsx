import { useState } from "react"
import { AppBar, Toolbar, Typography, Button, Drawer, Box, TextField, Link, FormControl, Select, MenuItem, InputLabel, IconButton, Stack, Alert, Snackbar } from "@mui/material"

import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import RemoveIcon from '@mui/icons-material/Remove';
import CircleIcon from '@mui/icons-material/Circle';

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

const ViewAudience = () => {
  const [open, setOpen] = useState(false)
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [newSchema, setNewSchema] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setSegmentName("")
    setSelectedSchemas([])
    setNewSchema("")
    setShowErrors(false);

  }

  const handleAddSchema = () => {
    if (newSchema) {
      setSelectedSchemas([...selectedSchemas, newSchema]);
      setNewSchema("");
    }
  };

  const handleRemove = (value) => {
    setSelectedSchemas(selectedSchemas.filter((item) => item !== value));
  };
  const handleSchemaChange = (index, newValue) => {
    const updated = [...selectedSchemas];
    updated[index] = newValue;
    setSelectedSchemas(updated);
  };

  const getAvailableOptions = (excludeValue = null) =>
    schemaOptions.filter(
      (opt) =>
        (!selectedSchemas.includes(opt.value) || opt.value === excludeValue)
    );

  const handleSaveSegment = async () => {
    if (!segmentName || selectedSchemas.length === 0) {
      setShowErrors(true);
      return;
    }
    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map((val) => {
        const label = schemaOptions.find((opt) => opt.value === val)?.label;
        return { [val]: label };
      }),
    };
    console.log(payload, "payloaddd")
    try {
      const response = await fetch("https://webhook.site/6e739414-1c4b-40b5-87c0-0b19adf52a0e", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      console.log(response, "ressss")
      if (response.ok) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      }
      setShowErrors(false);
      handleClose();
      console.log("Data sent successfully!");
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };

  return (
    <Box>
      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setShowSuccess(false)} severity="success" variant="filled">
          The new segment added successfully!
        </Alert>
      </Snackbar>

      <Box>
        <AppBar position="fixed" sx={{ bgcolor: "#05acbeff" }}>
          <Toolbar sx={{ display: "flex", alignItems: "center" }}>
            <ArrowBackIosIcon sx={{ fontSize: 16, cursor: "pointer" }} />
            <Typography variant="body1" sx={{ pl: 2 }}>
              View Audience
            </Typography>
          </Toolbar>
        </AppBar>
      </Box>
      <Box
        sx={{
          position: "fixed",
          top: 100,
          left: 100,
          zIndex: 10,
        }}
      >
        <Button
          variant="outlined"
          sx={{
            backgroundColor: "#fff",
            fontWeight: 500,
            borderColor: "#05acbeff",
            color: "#05acbeff",
            "&:hover": {
              backgroundColor: "#e6f7f8",
            },
          }}
          onClick={handleOpen}
        >
          Save Segment
        </Button>
      </Box>

      <Drawer
        anchor="right"
        open={open}
        onClose={handleClose}
        variant="temporary"
        PaperProps={{
          sx: {
            width: { xs: "70%", sm: 400 },
            display: "flex",
            flexDirection: "column",
            height: "100%",
          },
        }}
      >
        <Toolbar sx={{ display: "flex", alignItems: "center", bgcolor: "#05acbeff", flexShrink: 0, }}>
          <ArrowBackIosIcon sx={{ fontSize: 16, cursor: "pointer", color: "#fff" }} />
          <Typography variant="body1" sx={{ pl: 2, color: "#fff" }}>
            Saving Segment
          </Typography>
        </Toolbar>
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
          }}
        >
          <Box sx={{
            margin: "30px"
          }}>
            <Typography sx={{ mb: 2 }} variant="body2">Enter the Name of the Segment</Typography>
            <TextField
              fullWidth
              size="small"
              placeholder="Name of the segment"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
              sx={{ mb: 2 }}
              error={!segmentName && showErrors}
              helperText={showErrors && !segmentName ? "Segment name is required." : ""} />
            <Typography variant="body2">To Save your Segment,you need to add the schemas to build the query.</Typography>
          </Box>

          <Box sx={{
            display: "flex", justifyContent: "flex-end",
            alignItems: "center",
            gap: 1,
            paddingRight: 5
          }}>
            <CircleIcon sx={{ fontSize: 10, color: "#14941F" }} />
            - User Traits
            <CircleIcon sx={{ fontSize: 10, color: "#D20103" }} />
            - Group Traits
          </Box>
          <Box
            sx={{
              border: "1px solid #05acbeff",
              borderBlockColor: "blue",
              p: 2,
              borderRadius: 2,
              margin: "30px"
            }}
          >
            {selectedSchemas.length === 0 && (
              <Typography variant="body2" sx={{ color: "gray" }}>
                No schemas added yet
              </Typography>
            )}
            {selectedSchemas.map((schema, index) => (
              <Box
                key={schema + index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 1,
                  gap: 1,
                }}
              >
                <CircleIcon sx={{ fontSize: 10, mr: 1, color: "#14941F" }} />
                <FormControl fullWidth size="small">
                  <Select
                    value={schema}
                    onChange={(e) => handleSchemaChange(index, e.target.value)}
                  >
                    {getAvailableOptions(schema).map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <IconButton onClick={() => handleRemove(schema)} sx={{ backgroundColor: "#EEF9F9", borderRadius: "10px" }}>
                  <RemoveIcon />
                </IconButton>
              </Box>
            ))}
          </Box>
          <Box sx={{
            display: "flex",
            alignItems: "center",
            margin: "45px",
            mb: 1,
            gap: 1,
          }}>
            <CircleIcon sx={{ fontSize: 10, mr: 1, color: "#b0b1b0ff" }} />
            <FormControl fullWidth size="small">
              <InputLabel>Add schema to segment</InputLabel>
              <Select
                label="Add schema to segment"
                value={newSchema}
                onChange={(e) => setNewSchema(e.target.value)}
                disabled={selectedSchemas?.length >= 7}
                error={selectedSchemas.length === 0 && showErrors}
              >
                {getAvailableOptions().map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <IconButton sx={{ backgroundColor: "#EEF9F9", borderRadius: "10px" }}>
              <RemoveIcon />
            </IconButton>
          </Box>
          {selectedSchemas.length === 0 && showErrors && (
            <Typography color="error" variant="caption" sx={{ paddingLeft: "45px" }}>
              Add at least one schema before saving.
            </Typography>
          )}
          <Link
            component="button"
            variant="body2"
            sx={{ paddingLeft: "40px" }}
            onClick={handleAddSchema}
          >
            + Add new schema
          </Link>
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            p: 2,
            bgcolor: "#EBF3F3",
            bottom: 0

          }}
        >
          <Button
            variant="contained"
            onClick={handleSaveSegment}
            sx={{ backgroundColor: "#05acbeff", cursor: "pointer" }}
          >
            Save the Segment
          </Button>
          <Button color="error"
            onClick={handleClose}
            sx={{ cursor: "pointer", backgroundColor: "#fff" }}
          >
            Cancel
          </Button>
        </Box>
      </Drawer>
    </Box>
  )
}
export default ViewAudience